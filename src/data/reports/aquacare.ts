import type { ProjectReport } from "./types";

export const aquacare = {
  summary: "AquaCare is a team capstone that measures water quality at a bangus (milkfish) cage. It uses three sensors to collect readings, a web dashboard to show trends, and text messages to alert operators when readings cross defined thresholds. Operators can also download records for a selected date range.",
  background: "The team designed AquaCare for fish-cage operations where water quality can change between manual checks. The capstone combined field hardware with a records system so operators could observe current conditions and compare them with earlier measurements. A deployment certificate records completion in March 2026.",
  objectives: [
    "Collect pH, dissolved oxygen, and temperature measurements from the water at the cage.",
    "Transmit measurements over Wi-Fi and store them for dashboard charts and date-range reports.",
    "Send a text message when a measurement crosses the configured limit.",
  ],
  stakeholders: [
    { label: "Fish-cage operators", detail: "Monitor the water around their stock, review changes over time, and respond when the system flags a reading." },
    { label: "Capstone team", detail: "Integrate and validate the field device, document its operating constraints, and demonstrate the system during deployment." },
  ],
  scope: "The field device measures water pH, dissolved oxygen, and temperature. The web system displays and retains measurements for review. The deployment manuscript covers date-range reports and SMS alerts.",
  limitations: "Dashboard updates depend on the ESP32’s Wi-Fi connection. SMS delivery depends on cellular coverage. The documented field work concerns a bangus fish cage. Longer-term uptime and performance at additional sites await confirmation.",
  responsibilities: [
    "I integrated the analog pH and dissolved oxygen sensors and the temperature sensor into the capstone’s IoT device.",
    "I co-developed and co-presented the capstone with Princess Gia J. Celocia, Tyrone Ken P. Pareja, and Abegail G. Remonde. The team shared responsibility for the complete system and deployment. Individual ownership of the dashboard and reporting modules awaits confirmation.",
  ],
  technologies: [
    { label: "Analog pH and dissolved oxygen sensors and DS18B20", detail: "Measure acidity, dissolved oxygen, and water temperature at the cage." },
    { label: "SIM800L GSM module", detail: "Sends SMS alerts when a measurement crosses a defined threshold." },
    { label: "Arduino IDE", detail: "Programs the embedded controller and supports sensor integration checks." },
  ],
  architecture: {
    description: "The deployment manuscript describes a web data path and a separate alert path. The controller processes readings before sending them over Wi-Fi to the web system. The GSM module handles threshold alerts.",
    stages: [
      { label: "Field sensors", detail: "Measure pH, dissolved oxygen, and water temperature." },
      { label: "Arduino Uno", detail: "Collects and processes the sensor readings." },
      { label: "ESP32", detail: "Transmits processed readings to the web system over Wi-Fi." },
      { label: "PHP and MySQL", detail: "Store readings and make them available in the dashboard, charts, and reports." },
    ],
  },
  features: [
    { label: "Live readings and historical charts", detail: "The dashboard shows each parameter so operators can check current conditions and review trends." },
    { label: "Threshold notifications", detail: "The field setup sends an SMS when a reading crosses a configured threshold." },
    { label: "Date-range reports", detail: "Operators select a date range and download a report based on saved measurements." },
  ],
  implementation: [
    "The device integrates analog and digital sensors on the same controller. The Arduino reads the sensors and passes measurements to the ESP32 for wireless transmission.",
    "The team used separate Wi-Fi and GSM paths for dashboard data and SMS alerts. This separates network delivery of the readings from delivery of threshold messages.",
  ],
  validation: [
    "The capstone test log records passes for collecting the three measurements, saving them to the database, and transmitting them to the dashboard over Wi-Fi.",
    "The log also covers threshold alerts, dashboard display, and generation of a report for a selected date range. These checks establish functional behavior under the documented test conditions.",
  ],
  impact: "The team presented the project at the International Conference on Agricultural Research and Innovation (ICARI) in December 2025 and documented deployment in March 2026. The demonstrated workflow gives operators a way to review measurements between manual checks.",
  outcomeSummary: "The team presented AquaCare at ICARI in December 2025 and documented its deployment in March 2026.",
  future: [
    "Measure reliability over longer deployments and document sensor maintenance and recalibration intervals.",
    "Evaluate local buffering and resynchronization where cage-side connectivity is intermittent.",
  ],
  conclusion: "AquaCare connects the field device I built to a team-developed monitoring workflow that runs from measurement to operator review.",
  sources: [
    { label: "AquaCare capstone deployment manuscript, including the system test log" },
    { label: "ICARI presentation and deployment certificates", href: "/#certifications" },
  ],
  related: ["facial-attendance", "hospital-management"],
} satisfies ProjectReport;
