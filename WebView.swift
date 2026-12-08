import SwiftUI
import WebKit

struct WebView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let web = WKWebView(frame: .zero, configuration: WKWebViewConfiguration())
        web.navigationDelegate = context.coordinator
        web.allowsBackForwardNavigationGestures = true   // deslizar da borda esquerda para voltar
        web.isOpaque = false
        web.backgroundColor = .clear
        if let pasta = Bundle.main.url(forResource: "www", withExtension: nil) {
            web.loadFileURL(pasta.appendingPathComponent("index.html"), allowingReadAccessTo: pasta)
        }
        return web
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    func makeCoordinator() -> Coordinator { Coordinator() }

    final class Coordinator: NSObject, WKNavigationDelegate {
        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            if let url = navigationAction.request.url, !url.isFileURL, url.scheme == "http" || url.scheme == "https" {
                UIApplication.shared.open(url)   // links externos abrem no Safari
                decisionHandler(.cancel)
            } else {
                decisionHandler(.allow)
            }
        }
    }
}
