
import { useSyncExternalStore } from "react";
import { properties } from "@/app/lib/properties";

const STORAGE_KEY = "kf_admin_properties";
const DELETED_KEY = "kf_deleted_properties";
const UPDATE_EVENT = "kf-properties-updated";

let cachedRaw = null;
let cachedAllProperties = properties;
let cachedActiveProperties = properties.filter(
  (property) =>
    property.status !== "Archived" &&
    property.confidential !== true
);

function readArray(key) {
  const value = JSON.parse(localStorage.getItem(key) || "[]");

  if (!Array.isArray(value)) {
    throw new Error(`Invalid data in ${key}`);
  }

  return value;
}

// Returns all properties, including archived and confidential ones.
export function getAllPropertiesSnapshot() {
  if (typeof window === "undefined") {
    return properties;
  }

  const raw = localStorage.getItem(STORAGE_KEY) || "[]";
  const deletedRaw = localStorage.getItem(DELETED_KEY) || "[]";
  const currentRaw = `${raw}|||${deletedRaw}`;

  if (currentRaw === cachedRaw) {
    return cachedAllProperties;
  }

  try {
    const savedProperties = JSON.parse(raw);
    const deletedIds = JSON.parse(deletedRaw);

    if (!Array.isArray(savedProperties) || !Array.isArray(deletedIds)) {
      throw new Error("Invalid property storage data");
    }

    const deletedSet = new Set(deletedIds.map(String));

    const propertyMap = new Map(
      properties
        .filter((property) => !deletedSet.has(String(property.id)))
        .map((property) => [String(property.id), property])
    );

    savedProperties.forEach((savedProperty) => {
      if (!savedProperty?.id) return;

      const id = String(savedProperty.id);

      if (deletedSet.has(id)) return;

      const original = propertyMap.get(id);

      propertyMap.set(id, {
        ...original,
        ...savedProperty,
      });
    });

    cachedRaw = currentRaw;
    cachedAllProperties = Array.from(propertyMap.values());

    cachedActiveProperties = cachedAllProperties.filter(
      (property) =>
        property.status !== "Archived" &&
        property.confidential !== true
    );

    return cachedAllProperties;
  } catch (error) {
    console.error("Unable to load property inventory:", error);

    cachedRaw = currentRaw;
    cachedAllProperties = properties;

    cachedActiveProperties = properties.filter(
      (property) =>
        property.status !== "Archived" &&
        property.confidential !== true
    );

    return cachedAllProperties;
  }
}

// Investor-facing inventory: active and public properties only.
export function getPropertiesSnapshot() {
  getAllPropertiesSnapshot();
  return cachedActiveProperties;
}

const serverPropertiesSnapshot = properties.filter(
  (property) =>
    property.status !== "Archived" &&
    property.confidential !== true
);

export function getServerPropertiesSnapshot() {
  return serverPropertiesSnapshot;
}

export function getServerAllPropertiesSnapshot() {
  return properties;
}

export function subscribeToProperties(callback) {
  if (typeof window === "undefined") {
    return () => {};
  }

  function handleStorage(event) {
    if (
      event.key === STORAGE_KEY ||
      event.key === DELETED_KEY
    ) {
      callback();
    }
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(UPDATE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(UPDATE_EVENT, callback);
  };
}

// Hook for investor-facing pages.
export function useProperties() {
  return useSyncExternalStore(
    subscribeToProperties,
    getPropertiesSnapshot,
    getServerPropertiesSnapshot
  );
}

// Hook for administration.
export function useAllProperties() {
  return useSyncExternalStore(
    subscribeToProperties,
    getAllPropertiesSnapshot,
    getServerAllPropertiesSnapshot
  );
}

export function getPropertyById(id) {
  return getAllPropertiesSnapshot().find(
    (property) => String(property.id) === String(id)
  );
}

function writeSavedProperty(property) {
  const savedProperties = readArray(STORAGE_KEY);

  const existingIndex = savedProperties.findIndex(
    (item) => String(item.id) === String(property.id)
  );

  if (existingIndex >= 0) {
    savedProperties[existingIndex] = property;
  } else {
    savedProperties.push(property);
  }

  const deletedIds = readArray(DELETED_KEY).filter(
    (id) => String(id) !== String(property.id)
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(savedProperties)
  );

  localStorage.setItem(
    DELETED_KEY,
    JSON.stringify(deletedIds)
  );

  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function saveProperty(property) {
  if (typeof window === "undefined") {
    throw new Error("Properties can only be saved in the browser.");
  }

  writeSavedProperty(property);
}

export function archiveProperty(id) {
  if (typeof window === "undefined") {
    throw new Error("Properties can only be archived in the browser.");
  }

  const property = getAllPropertiesSnapshot().find(
    (item) => String(item.id) === String(id)
  );

  if (!property) {
    throw new Error("Property not found.");
  }

  if (property.status === "Archived") return;

  writeSavedProperty({
    ...property,
    archivedFromStatus: property.status || "Active",
    status: "Archived",
  });
}

export function restoreProperty(id) {
  if (typeof window === "undefined") {
    throw new Error("Properties can only be restored in the browser.");
  }

  const property = getAllPropertiesSnapshot().find(
    (item) => String(item.id) === String(id)
  );

  if (!property || property.status !== "Archived") {
    throw new Error("Archived property not found.");
  }

  const {
    archivedFromStatus,
    ...propertyWithoutArchiveField
  } = property;

  writeSavedProperty({
    ...propertyWithoutArchiveField,
    status: archivedFromStatus || "Active",
  });
}

export function deleteProperty(id) {
  if (typeof window === "undefined") {
    throw new Error("Properties can only be deleted in the browser.");
  }

  const savedProperties = readArray(STORAGE_KEY);
  const deletedIds = readArray(DELETED_KEY);
  const idString = String(id);

  const updatedProperties = savedProperties.filter(
    (property) => String(property.id) !== idString
  );

  const updatedDeletedIds = [
    ...new Set([...deletedIds.map(String), idString]),
  ];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedProperties)
  );

  localStorage.setItem(
    DELETED_KEY,
    JSON.stringify(updatedDeletedIds)
  );

  window.dispatchEvent(new Event(UPDATE_EVENT));
}
