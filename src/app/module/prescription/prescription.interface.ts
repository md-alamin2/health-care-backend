export interface ICreatePrescriptionPayload {
    appointmentId: string;
    followUpDate: Date;
    instruction: string;
}

export interface IUpdatePrescriptionPayload {
    followUpDate?: Date;
    instruction?: string;
}