const TRANSPORT_SERVICE_IDS = ["metro_line_1", "metro_line_2", "omsa", "teleferico"] as const;

export type TransportService = (typeof TRANSPORT_SERVICE_IDS)[number];

export function isTransportService(value: unknown): value is TransportService {
  return TRANSPORT_SERVICE_IDS.some((service) => service === value);
}
