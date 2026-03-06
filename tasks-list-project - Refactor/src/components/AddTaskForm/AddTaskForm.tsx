"use client" ;

// : client validation  نطبق فيه  client componnent لدينا 

import { createTask } from "@/utils/actions"
import { CreateTaskDto } from "@/utils/dtos";
import { CreateTaskSchema } from "@/utils/validationSchema";
import { toast } from "react-toastify";

const AddTaskForm = () => {

    const clientAction = async (formData: FormData) => {
        // احضار البيانات  =>  values from Inputs 
        const title = formData.get("title")?.toString();               //string | undefined
        const description = formData.get("description")?.toString();   //string | undefined

        //  Client Validation => validation Zod:
        const validation = CreateTaskSchema.safeParse( {title ,description });
        if (!validation.success){
            toast.error(validation.error.issues[0].message);
        }

        // call ServerAction :
        await createTask({title , description} as CreateTaskDto);
    }

    return (
        <form action={clientAction}>
            <input type="text" name="title" placeholder="Task Title" />
            <textarea name="description" rows={5} placeholder="Task Description"></textarea>
            <button type="submit">Add Task</button>
        </form>
    )
}

export default AddTaskForm