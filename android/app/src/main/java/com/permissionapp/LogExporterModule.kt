package com.permissionapp

import com.facebook.react.bridge.*
import java.io.File

class LogExporterModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "LogExporter"

    @ReactMethod
    fun exportLog(content: String, promise: Promise) {
        try {
            val dir = reactApplicationContext.getExternalFilesDir(null)
                ?: reactApplicationContext.filesDir
            val file = File(dir, "audit_log.txt")
            file.writeText(content)
            promise.resolve(file.absolutePath)
        } catch (e: Exception) {
            promise.reject("WRITE_ERROR", e.message, e)
        }
    }
}