import { message } from "antd";

class ErrorService {
  public static parseErrorMessage(error: any): string {
    if (!error) return "An unknown error occurred. Please try again.";

    // If string was passed
    if (typeof error === "string") return error;

    // Axios response data error formats
    const data = error.response?.data;
    if (data) {
      if (typeof data === "string") return data;
      if (data.message && typeof data.message === "string") return data.message;
      if (data.error && typeof data.error === "string") return data.error;
      if (Array.isArray(data.errors) && data.errors.length > 0) {
        return typeof data.errors[0] === "string"
          ? data.errors[0]
          : data.errors[0]?.message || JSON.stringify(data.errors[0]);
      }
      if (typeof data.errors === "object" && data.errors !== null) {
        const firstKey = Object.keys(data.errors)[0];
        if (firstKey) {
          const val = data.errors[firstKey];
          return Array.isArray(val) ? val[0] : String(val);
        }
      }
    }

    if (error.message && typeof error.message === "string") {
      return error.message;
    }

    return "An unknown error occurred. Please try again.";
  }

  public static error(content: string, duration: number = 3): void {
    if (content) {
      message.error(content, duration);
    }
  }

  public static success(content: string, duration: number = 3): void {
    if (content) {
      message.success(content, duration);
    }
  }

  public static warning(content: string, duration: number = 3): void {
    if (content) {
      message.warning(content, duration);
    }
  }

  public static info(content: string, duration: number = 3): void {
    if (content) {
      message.info(content, duration);
    }
  }
}

export default ErrorService;
