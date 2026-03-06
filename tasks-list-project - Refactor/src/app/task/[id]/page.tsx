import StatusBadge from '@/components/StatusBadge/StatusBadge';
import { Task } from '@/generated/prisma/client'
import prisma from '@/utils/prisma'
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from '../task.module.css'
import { deleteTask, deleteTaskAgain } from '@/utils/actions';

interface Tprop {
    params: { id: string }
}

// SingleTask Info Page :
const TaskDetailsPage = async ({ params }: Tprop) => {

    // get single Task info from DB :
    const task = await prisma.task.findUnique({
        where: { id: parseInt(params.id) }
    }) as Task;

    console.log({ task });

    if (!task) notFound();


    /* ط2 */
    // const deleteTaskHandler = deleteTaskAgain.bind(null, task.id);

    return (
        <section className={styles.TaskDetailsPage}>
            <div className={styles.TopSection}>
                <Link href="/" className={styles.link_back}>
                    {"<<"} Back to tasks table
                </Link>
                <div className={styles.container_Btns}>
                    {/* Go To EditTaskPage */}
                    <Link href={`/task/${task.id}/edit`} className={styles.btn_edit}>
                        Edit
                    </Link>

                    {/*Delete Task :  ط1 */}
                    <form action={deleteTask}>
                        <input type="hidden" name='id' value={task.id} />
                        <button type="submit" className={styles.btn_delete}>Delete</button>
                    </form> 


                    {/*Delete Task :  ط2 */}
                    {/*<form action={deleteTaskHandler}>
                       //  bind () و استخدام  input id hidden  بالاستغناء عن 
                        <button type="submit" className={styles.btn_delete}>Delete</button>
                    </form>
                     */}
                </div>
            </div>

            <div className={styles.task_container}>
                <div className={styles.task_header}>
                    <h2 className="font-bold text-3xl">{task.title}</h2>
                    <StatusBadge status={task.status} />
                </div>
                <small className="text-yellow-400">
                    {new Date(task.createdAt).toDateString()}
                </small>
                <p className="mt-5 text-xl">{task.description}</p>
            </div>

        </section>
    )
}

export default TaskDetailsPage