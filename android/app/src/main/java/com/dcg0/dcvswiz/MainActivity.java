package com.dcg0.dcvswiz;

import android.app.Activity;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.view.Window;

public class MainActivity extends Activity {
  private static final String GAME_ASSET_URL = "file:///android_asset/game.html";
  private static final String GAME_ASSET_PATH = "/android_asset/game.html";

  private static boolean isGameUrl(String rawUrl) {
    if (rawUrl == null) {
      return false;
    }
    Uri uri = Uri.parse(rawUrl);
    return "file".equalsIgnoreCase(uri.getScheme())
        && uri.getHost() == null
        && GAME_ASSET_PATH.equals(uri.getPath());
  }

  private static final class GameOnlyWebViewClient extends WebViewClient {
    @Override
    public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
      return !isGameUrl(request.getUrl().toString());
    }

    @Override
    public boolean shouldOverrideUrlLoading(WebView view, String url) {
      return !isGameUrl(url);
    }
  }

  @Override
  public void onCreate(Bundle state) {
    super.onCreate(state);
    requestWindowFeature(Window.FEATURE_NO_TITLE);
    WebView view = new WebView(this);
    view.setWebViewClient(new GameOnlyWebViewClient());
    WebSettings settings = view.getSettings();
    settings.setJavaScriptEnabled(true);
    settings.setDomStorageEnabled(true);
    // Local file access is required for android_asset; file pages cannot access other files or origins.
    settings.setAllowFileAccess(true);
    settings.setAllowContentAccess(false);
    settings.setAllowFileAccessFromFileURLs(false);
    settings.setAllowUniversalAccessFromFileURLs(false);
    settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    settings.setMediaPlaybackRequiresUserGesture(false);
    view.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
    view.loadUrl(GAME_ASSET_URL);
    setContentView(view);
  }

  @Override
  public void onBackPressed() {
    super.onBackPressed();
  }
}
