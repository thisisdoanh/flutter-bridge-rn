// ============================================
// BridgeResponse - Discriminated union
// ============================================

export type BridgeResponse<T> =
  | { success: true; data: T }
  | { success: false; error?: string; code?: string };

// ============================================
// Handler request/response shapes
// ============================================

export interface BridgeHandlers {
  openCamera: {
    request: {
      quality?: number;
      maxWidth?: number;
      maxHeight?: number;
      saveToGallery?: boolean;
    };
    response: BridgeResponse<{
      uri: string;
      fileName?: string;
      mimeType?: string;
      fileSize?: number;
    }>;
  };

  openGallery: {
    request: {
      multiple?: boolean;
      maxFiles?: number;
      quality?: number;
    };
    response: BridgeResponse<{
      uris: string[];
      fileNames?: string[];
      mimeTypes?: string[];
    }>;
  };

  getLocation: {
    request: {
      highAccuracy?: boolean;
      timeout?: number;
    };
    response: BridgeResponse<{
      latitude: number;
      longitude: number;
      accuracy?: number;
      altitude?: number;
    }>;
  };

  getUserInfo: {
    request: Record<string, never>;
    response: BridgeResponse<{
      id: string;
      name?: string;
      email?: string;
      phone?: string;
      avatar?: string;
    }>;
  };

  share: {
    request: {
      title?: string;
      text?: string;
      url?: string;
    };
    response: BridgeResponse<void>;
  };

  setStorage: {
    request: {
      key: string;
      value: string;
    };
    response: BridgeResponse<void>;
  };

  getStorage: {
    request: {
      key: string;
    };
    response: BridgeResponse<string | null>;
  };
}

// ============================================
// BridgeHandlerName
// ============================================

export type BridgeHandlerName = keyof BridgeHandlers;
