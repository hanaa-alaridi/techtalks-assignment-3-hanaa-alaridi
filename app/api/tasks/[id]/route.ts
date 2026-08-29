import tasks from '@/app/data';
import { NextResponse } from "next/server";

export async function GET(
    request: Request, 
    { params } : { params: Promise < { id: string } > }) 
    {
    const resolvedParams = await params;
    const taskId = parseInt(resolvedParams.id);
    const task = tasks.find((t) => t.id === taskId);
    if (!task) {
        return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }
    return NextResponse.json({"data": task}, { status: 200 });
}

export async function PATCH(
    request: Request, 
    { params } : { params: Promise < { id: string } > })
    {
    const resolvedParams = await params;
    const taskId = parseInt(resolvedParams.id);
    const task = tasks.find((t) => t.id === taskId);
    if (!task) {
        return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }
    const body = await request.json();
    if (body.title === undefined && body.completed === undefined) {
        return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }
    if (body.completed !== undefined) {
    task.completed = Boolean(body.completed);
    }
    if (body.title !== undefined) {
    if (typeof body.title !== "string" || body.title.trim() === "") {
        return NextResponse.json({ error: "Title cannot be empty" }, { status: 400 }); //
    }
    task.title = body.title.trim();
    }
    return NextResponse.json({ "data": task }, { status: 200 });
}

export async function DELETE(
    request: Request, 
    { params } : { params: Promise < { id: string } > })
    {
    const resolvedParams = await params;
    const taskId = parseInt(resolvedParams.id);
    const task = tasks.find((t) => t.id === taskId);
    if (!task) {
        return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }
    const index = tasks.indexOf(task);
    tasks.splice(index, 1);
    return NextResponse.json({ "message": "Task deleted" }, { status: 200 });
}