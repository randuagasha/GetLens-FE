import HomeMotion from "@/components/customer/HomeMotion";
import HomeStateProvider from "@/components/customer/HomeState";
import CustomerNavbar from "@/components/customer/CustomerNavbar";
import HeroSection from "@/components/customer/HeroSection";
import QuickSearch from "@/components/customer/QuickSearch";
import CategorySection from "@/components/customer/CategorySection";
import FeaturedEquipment from "@/components/customer/FeaturedEquipment";
import PackageSection from "@/components/customer/PackageSection";
import HowItWorks from "@/components/customer/HowItWorks";
import WhyGetLens from "@/components/customer/WhyGetLens";
import EditorialBanner from "@/components/customer/EditorialBanner";
import FinalCTA from "@/components/customer/FinalCTA";
import CustomerFooter from "@/components/customer/CustomerFooter";

export default function CustomerHomePage() {
  return (
    <HomeStateProvider>
      <HomeMotion>
        <CustomerNavbar />
        <main>
          <HeroSection />
          <QuickSearch />
          <CategorySection />
          <FeaturedEquipment />
          <PackageSection />
          <HowItWorks />
          <WhyGetLens />
          <EditorialBanner />
          <FinalCTA />
        </main>
        <CustomerFooter />
      </HomeMotion>
    </HomeStateProvider>
  );
}
