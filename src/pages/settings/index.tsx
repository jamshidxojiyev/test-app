import { FC } from "react";
import { useSearchParams } from "react-router-dom";
import { PageHeader } from "../../components";
import { CategoryPage, UnitPage } from "./components";
import { TabButton, TabPanel, TabsBar } from "./styles.s";

type SettingsTab = "categories" | "units";

const SettingsPage: FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab: SettingsTab =
    searchParams.get("tab") === "units" ? "units" : "categories";

  const setActiveTab = (tab: SettingsTab) => {
    setSearchParams(
      (prev) => {
        prev.set("tab", tab);
        return prev;
      },
      { replace: true },
    );
  };

  return (
    <>
      <PageHeader
        title="Sozlamalar"
        subtitle="Kategoriya va o'lchov birliklarini boshqarish"
      />

      <TabsBar>
        <TabButton
          type="button"
          $active={activeTab === "categories"}
          onClick={() => setActiveTab("categories")}
        >
          Kategoriyalar
        </TabButton>
        <TabButton
          type="button"
          $active={activeTab === "units"}
          onClick={() => setActiveTab("units")}
        >
          O'lchov birliklari
        </TabButton>
      </TabsBar>

      <TabPanel>
        {activeTab === "categories" ? <CategoryPage /> : <UnitPage />}
      </TabPanel>
    </>
  );
};

export default SettingsPage;
