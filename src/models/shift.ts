export interface ShiftModel {
    id: string;
    clinicId: string;
    patientId: string;
    professionalId: string;
    scheduledStart: Date;
    scheduledEnd: Date;
    status: string;
    isOneShot: boolean;
    lateToleranceMinutes: number;
    chargeAmount: number | null;
    professionalPayAmount: number | null;
    checkedInAt: Date | null;
    checkedOutAt: Date | null;
    lateMinutes: number;
    completedAt: Date | null;
    createdBy: string | null;
    createdAt: Date;
    updatedAt: Date;
}