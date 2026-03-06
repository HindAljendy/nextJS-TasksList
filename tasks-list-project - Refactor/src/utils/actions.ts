"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import prisma from '@/utils/prisma'
import { CreateTaskDto } from "./dtos";
import { Status } from "@/generated/prisma/enums";


// create Task :
export async function createTask(newTask: CreateTaskDto) {

    // parameter formData  نستغني عن احضار البيانات و بالتالي نستغني عن 

    // Server Validation : important ,,
    // validation مبدئي =>   because of maybe the value is undefined
    if (typeof newTask.title !== 'string' || newTask.title.length < 2) return;
    if (typeof newTask.description !== 'string' || newTask.description.length < 4) return;

    // create Record in DB : => Try, Catch
    try {
        await prisma.task.create({
            data: {
                // key : value of input
                title: newTask.title,
                description: newTask.description
            }
        });
    } catch (error) {
        throw new Error("could not create the task , please try again .. ")
    }

    // revalidatePath("/"); "  convert HomePage "static Page"  To "dynamic Page" : لانه تم "
    redirect("/");
}

//! destructing  for  newTask Obj   : طريقة اخرى باجراء 

export async function createTaskAgain({ title, description }: CreateTaskDto) {

    // parameter formData  نستغني عن احضار البيانات و بالتالي نستغني عن 

    // validation مبدئي =>   because of maybe the value is undefined
    if (typeof title !== 'string' || title.length < 2) return;
    if (typeof description !== 'string' || description.length < 4) return;

    // create Record in DB :
    try {
        await prisma.task.create({
            data: {
                // key : value of input

                title,     // title : title
                description // description : description
            }
        });
    } catch (error) {
        throw new Error("could not create the task , please try again .. ")
    }

    //revalidatePath("/");
    redirect("/");
}


// Delete Task :  ط1
export async function deleteTask(formData: FormData) {

    // يحضر بيانات   : id
    //  Task Id  ليحذفها < = يحتاج الى  
    const id = formData.get("id")?.toString();

    // Server Validation :
    if (!id) return;

    // delete record from DB :
    // In HTML, all values ​​in input as text => string , regardless of the type of original data.
    // INt  لذلك تحول الى   => parseInt(id)

    try {
        await prisma.task.delete({
            where: { id: parseInt(id) }
        });
    } catch (error) {
        throw new Error("could not delete the task , please try again .. ")
    }

    // revalidatePath("/");
    redirect("/");
}


//! Delete Task : ط2
export async function deleteTaskAgain(id: number) {

    //   لا داعي لاحضار بيانات : id

    // Server Validation :
    if (!id) return;

    // delete record from DB :
    // id : number 
    try {
        await prisma.task.delete({
            where: { id: id }
        });
    } catch (error) {
        throw new Error("could not delete the task , please try again .. ")
    }

    //revalidatePath("/");
    redirect("/");
}

// Update Task :
export async function UpdateTask(formData: FormData) {

    //  ID يحضر البيانات  مع 
    const id = formData.get("id")?.toString();
    const title = formData.get("title")?.toString();
    const description = formData.get("description")?.toString();
    const status = formData.get("status") as Status;

    // Server Validation : important ,,
    if (typeof id !== 'string') return;
    if (typeof title !== 'string' || title.length < 2) return;
    if (typeof description !== 'string' || description.length < 4) return;
    if (!status) return;

    //update record from DB :
    try {
        await prisma.task.update({
            where: { id: parseInt(id) },
            data: { title, description, status }
        });
    } catch (error) {
        throw new Error("could not update the task , please try again .. ")
    }

    //revalidatePath("/");
    revalidatePath(`/task/${id}`);
    redirect(`/task/${id}`);
}