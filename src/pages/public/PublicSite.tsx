import { useEffect, useState } from "react";
import { isMissingTableError, supabase } from "../../lib/supabase";
import type { Service } from "../../types";
import { useBusinessSettings } from "../../hooks/useBusinessSettings";
import Navbar from "../../components/public/Navbar";
import Hero from "../../components/public/Hero";
import ServicesSection from "../../components/public/ServicesSection";
import About from "../../components/public/About";
import Process from "../../components/public/Process";
import Booking from "../../components/public/Booking";
import Footer from "../../components/public/Footer";
import Testimonials from "../../components/public/Testimonials";

export default function PublicSite() {
  const {
    settings,
    failed: settingsFailed,
    missingTable: settingsMissing,
    reload: reloadSettings,
  } = useBusinessSettings();
  const [services, setServices] = useState<Service[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [servicesFailed, setServicesFailed] = useState(false);
  const [servicesMissing, setServicesMissing] = useState(false);
  const [servicesAttempt, setServicesAttempt] = useState(0);
  const [preselectedService, setPreselectedService] = useState<Service | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;
    const fetchServices = async () => {
      setServicesFailed(false);
      setServicesMissing(false);
      try {
        const { data, error } = await supabase
          .from("services")
          .select("*")
          .eq("is_active", true)
          .order("price", { ascending: true });
        if (error) throw error;
        if (!cancelled) setServices((data as Service[]) ?? []);
      } catch (e) {
        if (!cancelled) {
          setServices([]);
          setServicesFailed(true);
          setServicesMissing(isMissingTableError(e));
        }
      } finally {
        if (!cancelled) setLoadingServices(false);
      }
    };
    fetchServices();
    return () => {
      cancelled = true;
    };
  }, [servicesAttempt]);

  const retryCatalog = () => {
    reloadSettings();
    setServicesAttempt((n) => n + 1);
  };

  const onBookService = (s: Service) => {
    setPreselectedService(s);
    setTimeout(() => {
      const el = document.getElementById("booking");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <div className="min-h-screen bg-ivory text-graphite">
      <Navbar settings={settings} />
      <main>
        <Hero settings={settings} />
        <ServicesSection
          services={services}
          loading={loadingServices}
          onBook={onBookService}
        />
        <About />
        <Process />
        <Testimonials />
        <Booking
          services={services}
          settings={settings}
          loadingServices={loadingServices}
          preselectedService={preselectedService}
          onConsumedPreselect={() => setPreselectedService(null)}
          catalogFailed={settingsFailed || servicesFailed}
          catalogMissing={settingsMissing || servicesMissing}
          onRetryCatalog={retryCatalog}
        />
      </main>
      <Footer settings={settings} />
    </div>
  );
}
