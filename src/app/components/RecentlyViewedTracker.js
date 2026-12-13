
"use client";

import { useEffect } from "react";

export default function RecentlyViewedTracker({ propertyId }) {
  useEffect(() => {
    try {
      const storageKey = "kf_recently_viewed";

      const savedProperties = JSON.parse(
        localStorage.getItem(storageKey) || "[]"
      );

      const validProperties = Array.isArray(savedProperties)
        ? savedProperties.filter((id) => typeof id === "string")
        : [];

      // Move the current property to the beginning.
      const updatedProperties = [
        propertyId,
        ...validProperties.filter((id) => id !== propertyId),
      ].slice(0, 6);

      localStorage.setItem(
        storageKey,
        JSON.stringify(updatedProperties)
      );
    } catch (error) {
      console.error("Unable to save recently viewed properties:", error);
    }
  }, [propertyId]);

  return null;
}
