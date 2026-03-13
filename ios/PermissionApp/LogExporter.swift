import Foundation

@objc(LogExporter)
class LogExporter: NSObject {
  @objc func exportLog(_ content: String, resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
    let dir = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
    let file = dir.appendingPathComponent("audit_log.txt")
    do {
      try content.write(to: file, atomically: true, encoding: .utf8)
      resolver(file.path)
    } catch {
      rejecter("WRITE_ERROR", error.localizedDescription, error)
    }
  }

  @objc static func requiresMainQueueSetup() -> Bool {
    return false
  }
}