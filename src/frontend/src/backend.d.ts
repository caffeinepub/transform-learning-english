import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Enquiry {
    id: bigint;
    name: string;
    courseInterest: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    getAllEnquiries(): Promise<Array<Enquiry>>;
    getEnquiryById(id: bigint): Promise<Enquiry>;
    searchEnquiriesByName(name: string): Promise<Array<Enquiry>>;
    submitEnquiry(name: string, phone: string, courseInterest: string, message: string): Promise<void>;
}
