"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, HardDrive, MemoryStick, Server } from "lucide-react";

interface StoreInfo {
    balance: number;
    cpu: number;
    memory: number;
    disk: number;
    slots: number;
    ports: number;
    backups: number;
    databases: number;
}

interface StoreInfoSectionProps {
  storeInfo: StoreInfo | null;
}

function StoreStatCard({ title, value, icon, unit }: { title: string; value: string | number; icon: React.ReactNode, unit: string }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value} <span className="text-sm font-medium text-muted-foreground">{unit}</span></div>
      </CardContent>
    </Card>
  );
}

export function StoreInfoSection({ storeInfo }: StoreInfoSectionProps) {
    if (!storeInfo) {
        return (
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                             <div className="h-4 bg-muted rounded w-24"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="h-8 bg-muted rounded w-20"></div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        )
    }

  return (
    <>
      <h2 className="text-2xl font-bold tracking-tight mb-4">Store Info</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StoreStatCard title="Available CPU" value={storeInfo.cpu} unit="cores" icon={<Cpu className="h-4 w-4" />} />
        <StoreStatCard title="Available RAM" value={storeInfo.memory / 1024} unit="GB" icon={<MemoryStick className="h-4 w-4" />} />
        <StoreStatCard title="Available Disk" value={storeInfo.disk / 1024} unit="GB" icon={<HardDrive className="h-4 w-4" />} />
        <StoreStatCard title="Other Resources" value={`${storeInfo.ports} ports, ${storeInfo.backups} backups`} unit="" icon={<Server className="h-4 w-4" />} />
      </div>
    </>
  );
}
