import SwiftUI

@main
struct MissalPauloVIApp: App {
    var body: some Scene {
        WindowGroup {
            ZStack {
                Color(red: 36/255, green: 84/255, blue: 56/255).ignoresSafeArea()
                WebView()
            }
        }
    }
}
