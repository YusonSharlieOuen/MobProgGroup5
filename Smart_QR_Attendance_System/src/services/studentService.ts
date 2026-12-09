import { supabase } from './supabase';

export interface QRStudent {
    student_id: string;
    student_name: string;
    course: string;
    created_at: string;
}

export async function getStudents(): Promise<QRStudent[]> {
    const { data, error } = await supabase
        .from('QRStudent')
        .select('*')
        .order('student_name', { ascending: true });

    if (error) {
        throw error;
    }

    return data as QRStudent[];
}

export async function getStudentById(
    studentId: string
): Promise<QRStudent | null> {

    const { data, error } = await supabase
        .from('QRStudent')
        .select('*')
        .eq('student_id', studentId)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data as QRStudent | null;
}