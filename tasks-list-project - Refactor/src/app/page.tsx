import Link from "next/link";
import styles from './page.module.css'
import prisma from '@/utils/prisma'
import { Task } from "@/generated/prisma/client";
import StatusBadge from "@/components/StatusBadge/StatusBadge";


// convert HomePage "static Page"  To "dynamic Page" :
export const dynamic="force-dynamic";

// export const revalidate = 10;

type T_Tasks = Array<Task>;

export default async function HomePage() {

  const tasks: T_Tasks = await prisma.task.findMany();
  console.log({ tasks });


  return (
    <section className={styles.HomePage}>
      <h1>Tasks List App</h1>
      <div className={styles.contentHome}>
        <Link href="/task/add">Add Task</Link>
      </div>

      {/* Table for show All Tasks  */}
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Task Title</th>
            <th>Task Status</th>
            <th>Task Details</th>
          </tr>
        </thead>
        <tbody>
          {
            tasks.map((task, index) => (
              <tr key={task.id}>
                <td>{index + 1}</td>
                <td>{task.title}</td>

                {/* <td>{task.status.toString()}</td>*/}
                <td><StatusBadge status={task.status}/></td>

                <td>
                  <Link href={`/task/${task.id}`} className={styles.edit_Btn}>Details</Link>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </section>
  );
}
