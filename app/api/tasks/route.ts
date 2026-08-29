import { NextResponse } from "next/server";
import tasks from '@/app/data';

export async function GET() {
    return NextResponse.json({"data": tasks}, { status: 200 });
}

export async function POST(request: Request) {
    const body = await request.json();
    if (!body.title || typeof body.title !== "string" || body.title.trim() === "") {
        return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }
    const newTask = {
        id: tasks.length + 1,
        title: body.title,
        completed: false
    };
    tasks.push(newTask);
    return NextResponse.json({"data": newTask}, { status: 201 });
}