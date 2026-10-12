import { z } from "zod";

export const courseSchema = z.object({
  // Basic Info (Step 1)
  title: z.string().min(3, "Title must be at least 3 characters"),
  category: z.string().min(1, "Please select a category"),
  level: z.string().optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  instructor: z.string().min(1, "Please select an instructor"),
  tags: z.array(z.string()).optional(),
  whatYouWillLearn: z.array(z.string()).optional(),
  hasCertificate: z.boolean().optional(),

  // Content (Step 2)
  thumbnail: z.any().optional(),
  previewVideo: z.any().optional(),
  duration: z.number().min(0).or(z.nan()).optional(),
  lessons: z.number().min(0).or(z.nan()).optional(),
  language: z.string().optional(),

  // Curriculum (Step 3)
  sections: z.array(
    z.object({
      id: z.string().optional(),
      title: z.string().min(1, "Section title is required"),
      lessons: z.array(
        z.object({
          id: z.string().optional(),
          title: z.string().min(1, "Lesson title is required"),
          duration: z.number().min(0).or(z.nan()).optional(),
          type: z.enum(["video", "article", "quiz"]).optional(),
          videoUrl: z.string().optional(),
          file: z.any().optional(),
        })
      ).min(1, "At least one lesson is required"),
    })
  ).optional(),

  // Pricing (Step 4)
  originalPrice: z.number().min(0, "Price must be at least 0"),
  salePrice: z.number().min(0).or(z.nan()).optional(),
  enrollmentType: z.enum(["PAID", "FREE", "SUBSCRIPTION", "paid", "free", "subscription"]).optional(),

  // Publish (Step 4)
  publishSettings: z.enum(["immediate", "schedule", "draft"]).optional(),
});

export type CourseFormData = z.infer<typeof courseSchema>;
