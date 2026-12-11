package com.modafebric.kare;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Kare'nin kendi yerli eklentileri (Capacitor bunları ancak super.onCreate'ten önce kaydedilirse görür)
        registerPlugin(CiftKameraPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
