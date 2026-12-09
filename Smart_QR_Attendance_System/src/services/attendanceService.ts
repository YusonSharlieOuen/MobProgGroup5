import { supabase } from './supabase';

export interface AttendanceResult {
    success: boolean;
    result: string;
    attendance_id: string | null;
    student_id: string;
    student_name: string | null;
    course: string | null;
    scanned_at: string | null;
    attendance_date: string | null;
}

export interface AttendanceRecord {
    id: string;
    event_id: string;
    student_id: string;
    scanned_at: string;
    attendance_date: string;

    QRStudent: {
        student_name: string;
        course: string;
    };
}

export async function recordAttendance(
    eventId: string,
    studentId: string,
    studentName: string,
    course: string,
): Promise<AttendanceResult> {
    const { data, error } = await supabase.rpc(
        'record_qr_attendance',
        {
            p_event_id: eventId,
            p_student_id: studentId,
            p_student_name: studentName,
            p_course: course,
        }
    );

    if (error) {
        throw error;
    }

    if (!data || data.length === 0) {
        throw new Error('No attendance result returned.');
    }

    return data[0] as AttendanceResult;
}

export async function getAttendanceByEvent(
    eventId: string
): Promise<AttendanceRecord[]> {
    const { data, error } = await supabase
        .from('QRAttendance')
        .select(`
            id,
            event_id,
            student_id,
            scanned_at,
            attendance_date,
            QRStudent (
                student_name,
                course
            )
        `)
        .eq('event_id', eventId)
        .order('scanned_at', { ascending: false });

    if (error) {
        throw error;
    }

    console.log('Attendance query result:', JSON.stringify(data, null, 2));

    return data as AttendanceRecord[];
}