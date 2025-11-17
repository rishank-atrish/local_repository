import mongoose from "mongoose";

// Schema for Lesson
const lessonSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    videoUrl: String,
    duration: String
});

// Schema for Course
const courseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    instructor: String,
    duration: String,
    rating: { type: Number, default: 0 },
    lessons: [lessonSchema]
});

// Schema for User Progress
const progressSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    completedLessons: [{ type: Boolean }],
    currentLesson: { type: Number, default: 0 }
});

// Models
const Course = mongoose.model('Course', courseSchema);
const Progress = mongoose.model('Progress', progressSchema);

// Get all courses
export const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get single course by ID
export const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: "Course not found" });
        res.json(course);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Create progress for a user in a course
export const createProgress = async (req, res) => {
    try {
        const { userId, courseId } = req.body;
        const course = await Course.findById(courseId);
        if (!course) return res.status(404).json({ message: "Course not found" });

        const progress = new Progress({
            userId,
            courseId,
            completedLessons: new Array(course.lessons.length).fill(false),
            currentLesson: 0
        });

        await progress.save();
        res.json({ message: "Progress created", progress });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update progress when user completes a lesson
export const updateProgress = async (req, res) => {
    try {
        const { userId, courseId, lessonIndex } = req.body;
        const progress = await Progress.findOne({ userId, courseId });
        if (!progress) return res.status(404).json({ message: "Progress not found" });

        progress.completedLessons[lessonIndex] = true;
        progress.currentLesson = lessonIndex + 1;
        await progress.save();

        res.json({ message: "Progress updated", progress });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export default { Course, Progress };
