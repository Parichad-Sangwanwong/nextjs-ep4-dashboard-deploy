import mongoose, {mongo, Schema} from "mongoose"

const userSchema = new Schema (
    {
        name: {
            type: String,
            require: true
        },
        email: {
            type: String,
            require: true
        },
        password: {
            type: String,
            require: true
        },
        role: {
            type: String,
            require: false,
            default: "user"
        }
    },
    {timestamps: true}
)

//เช็คว่ามีการสร้างuser schemaแล้วให้ใช้ตัวเดิม ถ้ายังก็สร้างใหม่
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;