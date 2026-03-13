#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(LogExporter, NSObject)

RCT_EXTERN_METHOD(exportLog:(NSString *)content
                  resolver:(RCTPromiseResolveBlock)resolver
                  rejecter:(RCTPromiseRejectBlock)rejecter)

@end