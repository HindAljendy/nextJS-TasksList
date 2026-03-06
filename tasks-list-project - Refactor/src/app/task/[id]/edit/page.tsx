import { Task } from '@/generated/prisma/client'
import prisma from '@/utils/prisma'
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from '../../task.module.css';
import { UpdateTask } from '@/utils/actions';


//EditTaskPage:

interface Tprop {
    params: { id: string }
}

const EditTaskPage = async ({ params }: Tprop) => {

    // get single Task info from DB :
    const task = await prisma.task.findUnique(
        { where: { id: parseInt(params.id) } }
    ) as Task;

    if (!task) notFound();
    // console.log({task});

    return (
        <section className={styles.EditTaskPage}>
            <Link href={`/task/${task.id}`}>
                {"<< "} Back to task details
            </Link>
            <div className={styles.taskContainer}>
                <h1>Edit Task</h1>

                {/* Edit Task : */}
                <form action={UpdateTask}>
                    {/* input TaskId hidden */}
                    <input type="hidden" name="id" value={task.id} />
                    
                    <input type="text" name="title" defaultValue={task.title} />
                    <select name="status" defaultValue={task.status}>
                        <option value="TODO">TODO</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="COMPLETED">COMPLETED</option>
                    </select>
                    <textarea name="description" rows={5} defaultValue={task.description}></textarea>
                    <button type="submit">Edit Task</button>
                </form>
            </div>
        </section>
    )
}

export default EditTaskPage