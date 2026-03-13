import {NativeModules} from 'react-native';

const {LogExporter} = NativeModules;

export function exportLogToFile(content: string): Promise<string> {
  if (!LogExporter) {
    return Promise.reject(new Error('LogExporter native module not available'));
  }
  return LogExporter.exportLog(content);
}