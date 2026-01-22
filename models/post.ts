import mongoose, {Schema} from "mongoose";

const postSchema = new Schema(
    {
        title: String,
        img: String,
        content: String,
        userEmail: String
    },
    {timestamps: true}
)

//เช็คถ้ามีuser modelsแล้วใช้ตัวเดิมถ้ายังไม่มีสร้างใหม่
const Post = mongoose.models.Post || mongoose.model("Post", postSchema);
export default Post;