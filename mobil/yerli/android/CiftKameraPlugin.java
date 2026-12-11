package com.modafebric.kare;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.util.Base64;

import androidx.activity.result.ActivityResult;
import androidx.camera.core.CameraInfo;
import androidx.camera.core.CameraSelector;
import androidx.camera.lifecycle.ProcessCameraProvider;
import androidx.core.content.ContextCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import com.google.common.util.concurrent.ListenableFuture;

import java.io.File;
import java.io.RandomAccessFile;
import java.util.List;

/**
 * Kare — ön ve arka kamerayı AYNI ANDA kullanan çekim (yalnızca destekleyen Android telefonlarda).
 * JS: Capacitor.Plugins.CiftKamera.destek() → {var}, ac({maxSn}) → {yol, tur}, oku({yol, ofs, len}) → {veri(base64), boyut}, sil({yol})
 */
@CapacitorPlugin(
    name = "CiftKamera",
    permissions = {
        @Permission(strings = { Manifest.permission.CAMERA, Manifest.permission.RECORD_AUDIO }, alias = "kamera")
    }
)
public class CiftKameraPlugin extends Plugin {

    @PluginMethod
    public void destek(PluginCall call) {
        try {
            ListenableFuture<ProcessCameraProvider> f = ProcessCameraProvider.getInstance(getContext());
            f.addListener(() -> {
                JSObject r = new JSObject();
                try {
                    r.put("var", ikiliVar(f.get()));
                } catch (Exception e) {
                    r.put("var", false);
                }
                call.resolve(r);
            }, ContextCompat.getMainExecutor(getContext()));
        } catch (Exception e) {
            JSObject r = new JSObject();
            r.put("var", false);
            call.resolve(r);
        }
    }

    static boolean ikiliVar(ProcessCameraProvider p) {
        for (List<CameraInfo> l : p.getAvailableConcurrentCameraInfos()) {
            boolean on = false, arka = false;
            for (CameraInfo i : l) {
                if (i.getLensFacing() == CameraSelector.LENS_FACING_FRONT) on = true;
                else if (i.getLensFacing() == CameraSelector.LENS_FACING_BACK) arka = true;
            }
            if (on && arka) return true;
        }
        return false;
    }

    @PluginMethod
    public void ac(PluginCall call) {
        if (getPermissionState("kamera") != PermissionState.GRANTED) {
            requestPermissionForAlias("kamera", call, "izinSonucu");
            return;
        }
        basla(call);
    }

    @PermissionCallback
    private void izinSonucu(PluginCall call) {
        if (getPermissionState("kamera") == PermissionState.GRANTED) basla(call);
        else call.reject("Kamera izni verilmedi", "IZIN");
    }

    private void basla(PluginCall call) {
        Intent i = new Intent(getContext(), CiftKameraActivity.class);
        i.putExtra("maxSn", call.getInt("maxSn", 60));
        startActivityForResult(call, i, "bitti");
    }

    @ActivityCallback
    private void bitti(PluginCall call, ActivityResult res) {
        if (call == null) return;
        Intent d = res.getData();
        if (res.getResultCode() != Activity.RESULT_OK || d == null) {
            String h = d != null ? d.getStringExtra("hata") : null;
            if (h != null) call.reject(h, "HATA");
            else call.reject("iptal", "IPTAL");
            return;
        }
        JSObject r = new JSObject();
        r.put("yol", d.getStringExtra("yol"));
        r.put("tur", d.getStringExtra("tur"));
        call.resolve(r);
    }

    /** Yalnızca bu eklentinin önbelleğe yazdığı dosyalar okunabilir/silinebilir. */
    private File guvenli(String yol) {
        if (yol == null) return null;
        try {
            File f = new File(yol).getCanonicalFile();
            File c = getContext().getCacheDir().getCanonicalFile();
            if (f.getParentFile() != null && f.getParentFile().equals(c) && f.getName().startsWith("kare-cift-")) return f;
        } catch (Exception ignored) {}
        return null;
    }

    @PluginMethod
    public void oku(PluginCall call) {
        File f = guvenli(call.getString("yol"));
        if (f == null || !f.exists()) { call.reject("Dosya yok"); return; }
        long ofs = call.getLong("ofs", 0L);
        int len = call.getInt("len", 2 * 1024 * 1024);
        try (RandomAccessFile r = new RandomAccessFile(f, "r")) {
            long n = r.length();
            int m = (int) Math.max(0, Math.min((long) len, n - ofs));
            byte[] b = new byte[m];
            r.seek(ofs);
            r.readFully(b);
            JSObject o = new JSObject();
            o.put("veri", Base64.encodeToString(b, Base64.NO_WRAP));
            o.put("boyut", n);
            call.resolve(o);
        } catch (Exception e) {
            call.reject("Okunamadı: " + e.getMessage());
        }
    }

    @PluginMethod
    public void sil(PluginCall call) {
        File f = guvenli(call.getString("yol"));
        if (f != null) //noinspection ResultOfMethodCallIgnored
            f.delete();
        call.resolve();
    }
}
