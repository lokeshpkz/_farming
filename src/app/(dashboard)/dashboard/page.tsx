"use client";

import { useEffect, useState, useCallback } from "react";
import { RotateCw, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CreditsSection } from "@/components/dashboard/credits-section";
import { StoreInfoSection } from "@/components/dashboard/store-info-section";
import { TokenUpdateForm } from "@/components/dashboard/token-update-form";
import { FarmingToggle } from "@/components/dashboard/farming-toggle";
import { useToast } from "@/hooks/use-toast";
import type { TrackingData } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface CreditsResponse {
  tracking: TrackingData;
  farmingStarted: boolean;
}

interface StoreInfoResponse {
  attributes: {
    balance: number;
    cpu: number;
    memory: number;
    disk: number;
    slots: number;
    ports: number;
    backups: number;
    databases: number;
  }
}

export default function DashboardPage() {
  const [creditsData, setCreditsData] = useState<CreditsResponse | null>(null);
  const [storeInfo, setStoreInfo] = useState<StoreInfoResponse['attributes'] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { toast } = useToast();

  const fetchData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setIsRefreshing(true); else setIsLoading(true);

    try {
      const [creditsRes, storeInfoRes] = await Promise.all([
        fetch("/api/user/credits"),
        fetch("/api/store-info"),
      ]);

      if (!creditsRes.ok || !storeInfoRes.ok) {
        throw new Error("Failed to fetch data");
      }

      const creditsJson: CreditsResponse = await creditsRes.json();
      const storeInfoJson: StoreInfoResponse = await storeInfoRes.json();
      
      setCreditsData(creditsJson);
      setStoreInfo(storeInfoJson.attributes);

      if (isRefresh) {
        toast({ title: "Data Refreshed", description: "Your latest data has been loaded." });
      }

    } catch (error) {
      toast({
        title: "Error fetching data",
        description: "Could not load dashboard data. Please try again later.",
        variant: "destructive",
      });
    } finally {
      if (isRefresh) setIsRefreshing(false); else setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  
  if (isLoading) {
      return (
          <div className="flex h-[80vh] items-center justify-center">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
      );
  }

  return (
    <div className="container mx-auto py-8 space-y-8 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to your CookieFarmer dashboard.</p>
        </div>
      </div>
      
      <CreditsSection credits={creditsData?.tracking ?? null} />
      
      <div className="space-y-8">
        <StoreInfoSection storeInfo={storeInfo} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <TokenUpdateForm />
          </div>
          <div className="lg:col-span-1 space-y-6">
              <Card>
                  <CardHeader>
                      <CardTitle>Farming Status</CardTitle>
                      <CardDescription>Control your credit farming activity.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                      {creditsData && <FarmingToggle initialFarmingStatus={creditsData.farmingStarted} />}
                      <Button onClick={() => fetchData(true)} disabled={isRefreshing} variant="outline" className="w-full">
                        <RotateCw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                        Refresh Data
                      </Button>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
