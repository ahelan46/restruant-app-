"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  UploadCloud,
  Building2,
  FileText,
  CreditCard,
  Printer,
  List,
  Loader2,
  Check,
} from "lucide-react";
import { httpClient } from "../../lib/authService";

const STEPS = [
  { id: 1, title: "Compliance", icon: FileText },
  { id: 2, title: "Branch Setup", icon: Building2 },
  { id: 3, title: "Hardware", icon: Printer },
  { id: 4, title: "Menu Import", icon: List },
];

export default function OnboardingWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Step 1 State
  const [complianceData, setComplianceData] = useState({
    gst_number: "",
    pan_number: "",
    fssai_license: "",
    bank_name: "",
    bank_account_number: "",
    bank_ifsc_code: "",
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);

  // Step 2 State
  const [branchData, setBranchData] = useState({
    branch_name: "",
    address: "",
    phone: "",
    manager_name: "",
  });
  const [branchId, setBranchId] = useState("");

  // Step 3 State
  const [hardwareData, setHardwareData] = useState({
    printer_ip_address: "",
    payment_gateway_keys: "",
  });

  // Step 4 State
  const [csvFile, setCsvFile] = useState<File | null>(null);

  const handleNext = async () => {
    setError("");
    setLoading(true);

    try {
      if (currentStep === 1) {
        // Submit Compliance
        const formData = new FormData();
        Object.entries(complianceData).forEach(([k, v]) => formData.append(k, v));
        if (logoFile) formData.append("logo", logoFile);

        await httpClient.post("/auth/onboarding/compliance/", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setCurrentStep(2);
      } else if (currentStep === 2) {
        // Submit Branch Setup
        const res = await httpClient.post("/auth/onboarding/branch/", branchData);
        if (res.data?.branch?.id) {
          setBranchId(res.data.branch.id);
        }
        setCurrentStep(3);
      } else if (currentStep === 3) {
        // Submit Hardware
        if (branchId) {
          await httpClient.post("/auth/onboarding/hardware/", {
            branch_id: branchId,
            printer_ip_address: hardwareData.printer_ip_address,
            payment_gateway_keys: hardwareData.payment_gateway_keys
              ? JSON.parse(hardwareData.payment_gateway_keys)
              : {},
          });
        }
        setCurrentStep(4);
      } else if (currentStep === 4) {
        // Submit Menu Import
        if (csvFile) {
          const formData = new FormData();
          formData.append("file", csvFile);
          await httpClient.post("/auth/onboarding/menu-import/", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
        }
        setCurrentStep(5); // Completion
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.response?.data?.error || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    setError("");
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(5);
    }
  };

  return (
    <div className="flex flex-col items-center py-6 px-4 sm:px-6 lg:px-8 font-sans w-full">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Restaurant Setup Wizard
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Let's get your platform configured and ready for business.
          </p>
        </div>

        {/* Stepper */}
        {currentStep < 5 && (
          <div className="mb-8">
            <nav aria-label="Progress">
              <ol role="list" className="flex items-center justify-between">
                {STEPS.map((step, stepIdx) => (
                  <li
                    key={step.title}
                    className={`relative ${stepIdx !== STEPS.length - 1 ? "pr-8 sm:pr-20" : ""}`}
                  >
                    <div className="flex items-center">
                      <div
                        className={`h-10 w-10 rounded-full flex items-center justify-center ring-4 ring-white shadow-sm
                          ${
                            currentStep > step.id
                              ? "bg-emerald-500"
                              : currentStep === step.id
                              ? "bg-blue-600"
                              : "bg-gray-200"
                          }`}
                      >
                        {currentStep > step.id ? (
                          <Check className="w-6 h-6 text-white" />
                        ) : (
                          <step.icon
                            className={`w-5 h-5 ${
                              currentStep === step.id ? "text-white" : "text-gray-500"
                            }`}
                          />
                        )}
                      </div>
                      {stepIdx !== STEPS.length - 1 && (
                        <div
                          className={`hidden sm:block absolute top-1/2 left-0 -translate-y-1/2 w-full h-1 
                            ${currentStep > step.id ? "bg-emerald-500" : "bg-gray-200"}`}
                          style={{ left: "2.5rem", width: "calc(100% - 2.5rem)" }}
                        />
                      )}
                    </div>
                    <div className="mt-3">
                      <span
                        className={`text-sm font-bold ${
                          currentStep >= step.id ? "text-gray-900" : "text-gray-400"
                        }`}
                      >
                        {step.title}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        )}

        {/* Main Card */}
        <div className="bg-white border border-gray-200 shadow-xl rounded-2xl overflow-hidden">
          <div className="px-6 py-8 sm:p-10">
            {error && (
              <div className="mb-6 bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {/* Step 1: Compliance */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Compliance & Banking</h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">GST Number</label>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      value={complianceData.gst_number}
                      onChange={(e) => setComplianceData({ ...complianceData, gst_number: e.target.value })}
                      placeholder="e.g. 22AAAAA0000A1Z5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">PAN Number</label>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      value={complianceData.pan_number}
                      onChange={(e) => setComplianceData({ ...complianceData, pan_number: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">FSSAI License</label>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      value={complianceData.fssai_license}
                      onChange={(e) => setComplianceData({ ...complianceData, fssai_license: e.target.value })}
                    />
                  </div>
                </div>

                <hr className="border-gray-200 my-6" />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">Bank Name</label>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      value={complianceData.bank_name}
                      onChange={(e) => setComplianceData({ ...complianceData, bank_name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">Account Number</label>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      value={complianceData.bank_account_number}
                      onChange={(e) => setComplianceData({ ...complianceData, bank_account_number: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">IFSC Code</label>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      value={complianceData.bank_ifsc_code}
                      onChange={(e) => setComplianceData({ ...complianceData, bank_ifsc_code: e.target.value })}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Restaurant Logo</label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div className="space-y-1 text-center">
                      <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-500 justify-center">
                        <label className="relative cursor-pointer rounded-md bg-transparent font-medium text-blue-500 hover:text-blue-400 focus-within:outline-none">
                          <span>Upload a file</span>
                          <input
                            type="file"
                            className="sr-only"
                            accept="image/*"
                            onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                          />
                        </label>
                      </div>
                      <p className="text-xs text-gray-500 font-medium">
                        {logoFile ? logoFile.name : "PNG, JPG up to 5MB"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Branch Setup */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Initial Branch Setup</h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700">Branch Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      className="mt-1 block w-full rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      value={branchData.branch_name}
                      onChange={(e) => setBranchData({ ...branchData, branch_name: e.target.value })}
                      placeholder="e.g. Downtown Cafe"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700">Full Address <span className="text-red-500">*</span></label>
                    <textarea
                      required
                      rows={3}
                      className="mt-1 block w-full rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      value={branchData.address}
                      onChange={(e) => setBranchData({ ...branchData, address: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">Contact Phone <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      className="mt-1 block w-full rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      value={branchData.phone}
                      onChange={(e) => setBranchData({ ...branchData, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">Manager Name</label>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      value={branchData.manager_name}
                      onChange={(e) => setBranchData({ ...branchData, manager_name: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Hardware & Payment */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Hardware & Integrations</h3>
                <p className="text-sm text-gray-500 mb-6 font-medium">You can configure these settings later from the dashboard.</p>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700">Thermal Printer IP Address</label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Printer className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 rounded-xl bg-gray-50 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      placeholder="192.168.1.100"
                      value={hardwareData.printer_ip_address}
                      onChange={(e) => setHardwareData({ ...hardwareData, printer_ip_address: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700">Payment Gateway API Keys (JSON)</label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 pt-3 pointer-events-none">
                      <CreditCard className="h-5 w-5 text-gray-400" />
                    </div>
                    <textarea
                      rows={4}
                      className="block w-full pl-10 rounded-xl bg-gray-50 border border-gray-300 text-gray-900 font-mono text-sm focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5"
                      placeholder='{"client_id": "...", "secret": "..."}'
                      value={hardwareData.payment_gateway_keys}
                      onChange={(e) => setHardwareData({ ...hardwareData, payment_gateway_keys: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Menu Import */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Bulk Menu Import</h3>
                <p className="text-sm text-gray-500 font-medium mb-6">Upload a CSV file to instantly generate your entire menu. The CSV must have columns: Category, Item, Description, Price, Is Veg.</p>
                
                <div className="mt-1 flex justify-center px-6 pt-10 pb-10 border-2 border-gray-300 border-dashed rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="space-y-2 text-center">
                    <List className="mx-auto h-16 w-16 text-blue-500 mb-4" />
                    <div className="flex text-sm text-gray-600 justify-center">
                      <label className="relative cursor-pointer rounded-md bg-transparent font-medium text-blue-500 hover:text-blue-400 focus-within:outline-none">
                        <span>Upload CSV File</span>
                        <input
                          type="file"
                          className="sr-only"
                          accept=".csv"
                          onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
                        />
                      </label>
                    </div>
                    <p className="text-xs text-gray-500 font-medium mt-2">
                      {csvFile ? (
                        <span className="text-emerald-600 font-bold">{csvFile.name}</span>
                      ) : (
                        "Select a valid .csv file"
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Completion */}
            {currentStep === 5 && (
              <div className="text-center py-12 animate-in zoom-in duration-500">
                <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-emerald-100 mb-6 shadow-inner">
                  <CheckCircle2 className="h-14 w-14 text-emerald-600" />
                </div>
                <h3 className="text-3xl font-extrabold text-gray-900 mb-2">All Set!</h3>
                <p className="text-gray-500 font-medium mb-8 max-w-md mx-auto">
                  Your restaurant is fully configured. You can tweak these settings anytime from the HR dashboard.
                </p>
                <button
                  onClick={() => router.push("/hr")}
                  className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-blue-600 hover:bg-blue-700 transition-all hover:scale-105"
                >
                  Go to Dashboard <ChevronRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Footer Controls */}
          {currentStep < 5 && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between rounded-b-2xl">
              <button
                type="button"
                onClick={handleSkip}
                className="text-gray-500 hover:text-gray-900 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
              >
                Skip for now
              </button>
              <button
                type="button"
                disabled={loading || (currentStep === 2 && (!branchData.branch_name || !branchData.address || !branchData.phone))}
                onClick={handleNext}
                className="inline-flex items-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
              >
                {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {currentStep === 4 ? "Complete Setup" : "Save & Continue"}
                {!loading && currentStep !== 4 && <ChevronRight className="ml-2 -mr-1 w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
