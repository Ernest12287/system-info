export interface SystemInfo {
  logBasicInfo(): void;
  logMemoryInfo(): void;
  logCpuInfo(): void;
  logLatency(host?: string): Promise<void>;
  logDiskInfo(): void;
  logBatteryInfo(): Promise<void>;
  logNetworkInfo(): void;
  logAllInfo(host?: string): Promise<void>;

  toJSON: {
    basic(): Record<string, string | number>;
    memory(): Record<string, string>;
    cpu(): Record<string, string> | null;
    latency(host?: string): Promise<Record<string, string> | { error: string }>;
    disk(): Promise<{ output?: string; error?: string }>;
    battery(): Promise<Record<string, string> | { error: string }>;
    network(): Array<{ name: string; family: string; address: string }>;
  };
}
