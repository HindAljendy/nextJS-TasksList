import Link from "next/link"
import styles from '../task.module.css'
import prisma from '@/utils/prisma'
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";


async function createTask(formData:FormData) {
    "use server";
    
    const title = formData.get("title")?.toString();   //  string | undefined
    const description = formData.get("description")?.toString();  // string | undefined

    console.log({ title, description });

    // validation مبدئي =>   because of maybe the value is undefined
    if (!title || !description) return console.log("Required");

    // create Task :
    await prisma.task.create({
        data : {title ,description }
    });

    revalidatePath("/");
    redirect("/");
}


const AddTaskPage = () => {
    return (
        <section className={styles.AddTaskPage}>
            <Link href="/">
                {"<<"} Back to tasks table
            </Link>
            <div className={styles.taskContainer}>
                <h1>Add Your Task</h1>

                {/* Form create task : */}
                <form action={createTask}>
                    <input type="text" name="title" placeholder="Task Title" />
                    <textarea name="description" rows={5} placeholder="Task Description"></textarea>
                    <button type="submit">Add Task</button>
                </form>
            </div>
        </section>
    )
}

export default AddTaskPage