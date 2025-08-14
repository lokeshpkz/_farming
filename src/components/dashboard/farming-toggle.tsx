"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

interface FarmingToggleProps {
  initialFarmingStatus: boolean;
}

export function FarmingToggle({ initialFarmingStatus }: FarmingToggleProps) {
  const [isFarming, setIsFarming] = useState(initialFarmingStatus);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleToggle = async (checked: boolean) => {
    setIsLoading(true);
    const endpoint = checked ? "/api/user/credits/start" : "/api/user/credits/stop";
    try {
      const response = await fetch(endpoint, { method: "POST" });
      if (response.ok) {
        setIsFarming(checked);
        toast({
          title: `Farming ${checked ? "Started" : "Stopped"}`,
          description: `Credit farming has been successfully ${checked ? "enabled" : "disabled"}.`,
        });
      } else {
        throw new Error("Failed to update status");
      }
    } catch (error) {
      toast({
        title: "Update Failed",
        description: "Could not change farming status. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center space-x-2">
      <Switch
        id="farming-mode"
        checked={isFarming}
        onCheckedChange={handleToggle}
        disabled={isLoading}
        aria-label="Toggle farming"
      />
      <Label htmlFor="farming-mode" className="text-lg">
        {isLoading ? "Updating..." : isFarming ? "Farming Active" : "Farming Paused"}
      </Label>
    </div>
  );
}
