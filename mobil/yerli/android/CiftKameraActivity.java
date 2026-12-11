package com.modafebric.kare;

import android.Manifest;
import android.annotation.SuppressLint;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.camera.core.CameraInfo;
import androidx.camera.core.CameraSelector;
import androidx.camera.core.CompositionSettings;
import androidx.camera.core.ConcurrentCamera;
import androidx.camera.core.Preview;
import androidx.camera.core.UseCaseGroup;
import androidx.camera.lifecycle.ProcessCameraProvider;
import androidx.camera.video.FallbackStrategy;
import androidx.camera.video.FileOutputOptions;
import androidx.camera.video.PendingRecording;
import androidx.camera.video.Quality;
import androidx.camera.video.QualitySelector;
import androidx.camera.video.Recorder;
import androidx.camera.video.Recording;
import androidx.camera.video.VideoCapture;
import androidx.camera.video.VideoRecordEvent;
import androidx.camera.view.PreviewView;
import androidx.core.content.ContextCompat;

import com.google.common.util.concurrent.ListenableFuture;

import java.io.File;
import java.io.FileOutputStream;
import java.util.Arrays;
import java.util.List;

/**
 * Ön ve arka kamera aynı anda: arka kamera tam ekran, ön kamera sol üstte küçük pencere.
 * Dokun = fotoğraf, basılı tut = video (ikisi birlikte kaydedilir). ⇄ hangi kameranın büyük olacağını değiştirir.
 */
public class CiftKameraActivity extends AppCompatActivity {
    private PreviewView pv;
    private ProcessCameraProvider prov;
    private CameraSelector on, arka;
    private VideoCapture<Recorder> vc;
    private Recording kayit;
    private File kayitDosya;
    private boolean arkaBuyuk = true, bitti = false;
    private TextView sure, ipucu;
    private View deklansor;
    private final Handler h = new Handler(Looper.getMainLooper());
    private long t0;
    private int maxSn = 60;

    private int dp(float v) { return Math.round(v * getResources().getDisplayMetrics().density); }

    private TextView yuvarlakDugme(String yazi) {
        TextView t = new TextView(this);
        t.setText(yazi);
        t.setTextColor(Color.WHITE);
        t.setTextSize(22);
        t.setGravity(Gravity.CENTER);
        GradientDrawable g = new GradientDrawable();
        g.setShape(GradientDrawable.OVAL);
        g.setColor(0x66000000);
        t.setBackground(g);
        return t;
    }

    @SuppressLint("ClickableViewAccessibility")
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        maxSn = Math.max(3, Math.min(180, getIntent().getIntExtra("maxSn", 60)));

        FrameLayout kok = new FrameLayout(this);
        kok.setBackgroundColor(Color.BLACK);
        pv = new PreviewView(this);
        pv.setImplementationMode(PreviewView.ImplementationMode.COMPATIBLE);
        pv.setScaleType(PreviewView.ScaleType.FILL_CENTER);
        kok.addView(pv, new FrameLayout.LayoutParams(-1, -1));

        TextView kapat = yuvarlakDugme("✕");
        FrameLayout.LayoutParams lk = new FrameLayout.LayoutParams(dp(46), dp(46), Gravity.TOP | Gravity.START);
        lk.setMargins(dp(16), dp(40), 0, 0);
        kok.addView(kapat, lk);
        kapat.setOnClickListener(v -> iptal());

        TextView cevir = yuvarlakDugme("⇄");
        FrameLayout.LayoutParams lc = new FrameLayout.LayoutParams(dp(46), dp(46), Gravity.TOP | Gravity.END);
        lc.setMargins(0, dp(40), dp(16), 0);
        kok.addView(cevir, lc);
        cevir.setOnClickListener(v -> { if (kayit == null && prov != null) { arkaBuyuk = !arkaBuyuk; bagla(); } });

        sure = new TextView(this);
        sure.setTextColor(Color.WHITE);
        sure.setTextSize(15);
        sure.setTypeface(Typeface.DEFAULT_BOLD);
        sure.setPadding(dp(12), dp(5), dp(12), dp(5));
        GradientDrawable sg = new GradientDrawable();
        sg.setCornerRadius(dp(14));
        sg.setColor(0xCCE11D48);
        sure.setBackground(sg);
        sure.setVisibility(View.GONE);
        FrameLayout.LayoutParams ls = new FrameLayout.LayoutParams(-2, -2, Gravity.TOP | Gravity.CENTER_HORIZONTAL);
        ls.setMargins(0, dp(48), 0, 0);
        kok.addView(sure, ls);

        ipucu = new TextView(this);
        ipucu.setText("Dokun: fotoğraf  ·  Basılı tut: video");
        ipucu.setTextColor(0xE6FFFFFF);
        ipucu.setTextSize(13);
        ipucu.setShadowLayer(6, 0, 1, Color.BLACK);
        FrameLayout.LayoutParams li = new FrameLayout.LayoutParams(-2, -2, Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL);
        li.setMargins(0, 0, 0, dp(150));
        kok.addView(ipucu, li);

        deklansor = new View(this);
        GradientDrawable dg = new GradientDrawable();
        dg.setShape(GradientDrawable.OVAL);
        dg.setColor(0x33FFFFFF);
        dg.setStroke(dp(5), Color.WHITE);
        deklansor.setBackground(dg);
        FrameLayout.LayoutParams ld = new FrameLayout.LayoutParams(dp(82), dp(82), Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL);
        ld.setMargins(0, 0, 0, dp(48));
        kok.addView(deklansor, ld);
        deklansor.setOnClickListener(v -> foto());
        deklansor.setOnLongClickListener(v -> { videoBasla(); return true; });
        deklansor.setOnTouchListener((v, e) -> {
            int a = e.getActionMasked();
            if ((a == MotionEvent.ACTION_UP || a == MotionEvent.ACTION_CANCEL) && kayit != null) videoDur();
            return false;
        });

        setContentView(kok);

        ListenableFuture<ProcessCameraProvider> f = ProcessCameraProvider.getInstance(this);
        f.addListener(() -> {
            try {
                prov = f.get();
                secicileriBul();
                if (on == null || arka == null) { hata("Bu telefon iki kamerayı aynı anda açamıyor"); return; }
                bagla();
            } catch (Exception e) {
                hata("Kamera açılamadı: " + e.getMessage());
            }
        }, ContextCompat.getMainExecutor(this));
    }

    private void secicileriBul() {
        for (List<CameraInfo> l : prov.getAvailableConcurrentCameraInfos()) {
            CameraSelector o = null, a = null;
            for (CameraInfo i : l) {
                if (i.getLensFacing() == CameraSelector.LENS_FACING_FRONT) o = i.getCameraSelector();
                else if (i.getLensFacing() == CameraSelector.LENS_FACING_BACK) a = i.getCameraSelector();
            }
            if (o != null && a != null) { on = o; arka = a; return; }
        }
    }

    private void bagla() {
        try {
            prov.unbindAll();
            Preview pr = new Preview.Builder().build();
            pr.setSurfaceProvider(pv.getSurfaceProvider());
            Recorder r = new Recorder.Builder()
                .setQualitySelector(QualitySelector.from(Quality.HD, FallbackStrategy.lowerQualityOrHigherThan(Quality.SD)))
                .build();
            vc = VideoCapture.withOutput(r);
            UseCaseGroup g = new UseCaseGroup.Builder().addUseCase(pr).addUseCase(vc).build();
            float s = 0.32f;
            CompositionSettings buyuk = new CompositionSettings.Builder()
                .setAlpha(1.0f).setOffset(0.0f, 0.0f).setScale(1.0f, 1.0f).build();
            // Normalleştirilmiş koordinatlar (-1..1, y yukarı): sol üst köşe, kenarlardan biraz içeride
            CompositionSettings kucuk = new CompositionSettings.Builder()
                .setAlpha(1.0f).setOffset(-(1.0f - s) + 0.07f, (1.0f - s) - 0.13f).setScale(s, s).build();
            ConcurrentCamera.SingleCameraConfig c1 = new ConcurrentCamera.SingleCameraConfig(arkaBuyuk ? arka : on, g, buyuk, this);
            ConcurrentCamera.SingleCameraConfig c2 = new ConcurrentCamera.SingleCameraConfig(arkaBuyuk ? on : arka, g, kucuk, this);
            prov.bindToLifecycle(Arrays.asList(c1, c2));
        } catch (Exception e) {
            hata("İki kamera birlikte başlatılamadı: " + e.getMessage());
        }
    }

    private void foto() {
        if (kayit != null || bitti) return;
        Bitmap bm = pv.getBitmap();
        if (bm == null) { Toast.makeText(this, "Kamera hazırlanıyor…", Toast.LENGTH_SHORT).show(); return; }
        File f = new File(getCacheDir(), "kare-cift-" + System.currentTimeMillis() + ".jpg");
        try (FileOutputStream o = new FileOutputStream(f)) {
            bm.compress(Bitmap.CompressFormat.JPEG, 93, o);
        } catch (Exception e) {
            hata("Fotoğraf kaydedilemedi");
            return;
        }
        sonuc(f, "image/jpeg");
    }

    @SuppressLint("MissingPermission")
    private void videoBasla() {
        if (kayit != null || vc == null || bitti) return;
        kayitDosya = new File(getCacheDir(), "kare-cift-" + System.currentTimeMillis() + ".mp4");
        PendingRecording p = vc.getOutput().prepareRecording(this, new FileOutputOptions.Builder(kayitDosya).build());
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED)
            p = p.withAudioEnabled();
        final File f = kayitDosya;
        kayit = p.start(ContextCompat.getMainExecutor(this), ev -> {
            if (ev instanceof VideoRecordEvent.Finalize) {
                kayit = null;
                h.removeCallbacksAndMessages(null);
                sure.setVisibility(View.GONE);
                long sn = SystemClock.elapsedRealtime() - t0;
                if (f.exists() && f.length() > 0 && sn >= 600) sonuc(f, "video/mp4");
                else { //noinspection ResultOfMethodCallIgnored
                    f.delete();
                    Toast.makeText(this, "Video için basılı tut", Toast.LENGTH_SHORT).show();
                }
            }
        });
        t0 = SystemClock.elapsedRealtime();
        ipucu.setVisibility(View.GONE);
        sure.setVisibility(View.VISIBLE);
        tik();
    }

    private void tik() {
        if (kayit == null) return;
        long sn = (SystemClock.elapsedRealtime() - t0) / 1000;
        sure.setText(String.format(java.util.Locale.ROOT, "● %d:%02d", sn / 60, sn % 60));
        if (sn >= maxSn) { videoDur(); return; }
        h.postDelayed(this::tik, 250);
    }

    private void videoDur() {
        if (kayit != null) { kayit.stop(); }
    }

    private void sonuc(File f, String tur) {
        if (bitti) return;
        bitti = true;
        Intent d = new Intent();
        d.putExtra("yol", f.getAbsolutePath());
        d.putExtra("tur", tur);
        setResult(RESULT_OK, d);
        finish();
    }

    private void hata(String m) {
        if (bitti) return;
        bitti = true;
        Intent d = new Intent();
        d.putExtra("hata", m);
        setResult(RESULT_CANCELED, d);
        finish();
    }

    private void iptal() {
        if (kayit != null) { kayit.stop(); kayit = null; }
        if (bitti) return;
        bitti = true;
        setResult(RESULT_CANCELED);
        finish();
    }

    @Override
    public void onBackPressed() {
        iptal();
        super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        h.removeCallbacksAndMessages(null);
        if (kayit != null) { try { kayit.stop(); } catch (Exception ignored) {} }
        if (prov != null) { try { prov.unbindAll(); } catch (Exception ignored) {} }
        super.onDestroy();
    }
}
