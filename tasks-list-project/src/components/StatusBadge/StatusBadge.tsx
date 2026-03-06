import { Status } from '@/generated/prisma/enums'
import styles from './StatusBadge.module.css'


interface Tprop {
    status: Status;
}

const StatusBadge = ({ status }: Tprop) => {

    /* create Customized style  for all status */
    const statusColor = status === Status.TODO ? styles.TODO_style
        : status === Status.IN_PROGRESS ? styles.IN_PROGRESS_style
            : styles.COMPLETED_style;


    return (
        <div className={`${statusColor} ${styles.StatusBadge}`}>
            {status.toString()}
        </div>
    )
}

export default StatusBadge