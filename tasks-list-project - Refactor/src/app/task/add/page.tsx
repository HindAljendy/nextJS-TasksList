import Link from "next/link"
import styles from '../task.module.css'
import AddTaskForm from "@/components/AddTaskForm/AddTaskForm";



const AddTaskPage = () => {
    return (
        <section className={styles.AddTaskPage}>
            <Link href="/">
                {"<<"} Back to tasks table
            </Link>
            <div className={styles.taskContainer}>
                <h1>Add Your Task</h1>

                {/* Form create task : */}
                {/* <AddTaskForm  createTask={createTask}/> */}
                <AddTaskForm />
            </div>
        </section>
    )
}

export default AddTaskPage