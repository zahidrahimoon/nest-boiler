export class ResponseHelper {
  /**
   * Standard success response format
   */
  static success<T>(data: T, message = 'Success') {
    return {
      success: true,
      message,
      data,
    };
  }

  /**
   * Paginated response format
   */
  static paginated<T>(
    data: T[],
    total: number,
    page: number,
    limit: number,
    message = 'Success',
  ) {
    return {
      success: true,
      message,
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Error response format
   */
  static error(message: string, errors?: any) {
    return {
      success: false,
      message,
      errors,
    };
  }
}
