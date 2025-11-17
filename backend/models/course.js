import mongoose from "mongoose";

const LessonSchema = new mongoose.Schema({
    title: String,
    description: String,
    videoUrl: String,
    duration: String
});

const CourseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    instructor: String,
    duration: String,
    rating: Number,
    lessons: [LessonSchema]
});

export default mongoose.model("Course", CourseSchema);
