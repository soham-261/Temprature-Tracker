import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TemperatureReading {
    temperature: number;
    unit: string;
    timestamp: Time;
    location: string;
}
export type Time = bigint;
export interface backendInterface {
    addReading(location: string, temperature: number, unit: string): Promise<void>;
    getAllReadings(): Promise<Array<[string, Array<TemperatureReading>]>>;
    getHistoryForLocation(location: string): Promise<Array<TemperatureReading>>;
    getLatestReading(location: string): Promise<TemperatureReading>;
}
