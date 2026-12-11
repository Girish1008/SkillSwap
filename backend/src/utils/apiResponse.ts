export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiResponseOptions<T> {
  success: boolean;
  statusCode?: number;
  message?: string;
  data?: T;
  meta?: PaginationMeta;
}

export class ApiResponse<T = unknown> {
  public readonly success: boolean;
  public readonly statusCode: number;
  public readonly message?: string;
  public readonly data?: T;
  public readonly meta?: PaginationMeta;

  constructor({ success, statusCode = 200, message, data, meta }: ApiResponseOptions<T>) {
    this.success = success;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.meta = meta;
  }

  static success<T>(data: T, message?: string, meta?: PaginationMeta, statusCode = 200) {
    return new ApiResponse<T>({
      success: true,
      statusCode,
      message,
      data,
      meta
    });
  }

  static created<T>(data: T, message = 'Resource created successfully') {
    return new ApiResponse<T>({
      success: true,
      statusCode: 201,
      message,
      data
    });
  }
}
