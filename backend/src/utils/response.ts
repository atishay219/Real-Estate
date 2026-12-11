export interface ApiResponseBody {
  success: boolean;
  message: string;
  partial?: boolean;
}

export function successResponse(
  message: string,
  partial?: boolean
): ApiResponseBody {
  return partial ? { success: true, message, partial: true } : { success: true, message };
}

export function errorResponse(message: string): ApiResponseBody {
  return { success: false, message };
}
