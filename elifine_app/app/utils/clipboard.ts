export function copyToClipboard(toCopy: string, message: string) {
  const toast = useToast();
  navigator.clipboard.writeText(toCopy).then(
    () => {
      toast.add({ title: message, color: "success", icon: "i-lucide-check-circle" });
    },
    () => {
      toast.add({ title: "Couldn't copy to clipboard", color: "error", icon: "i-lucide-circle-alert" });
    },
  );
}
