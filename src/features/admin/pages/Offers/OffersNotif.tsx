import { useState } from "react";
import Offers from "./components/Offers";
import AddButton from "../../../../components/ui/AddButton";
import Notifications from "./components/Notifications";
import AddOfferModal from "../../../../components/models/Offers/AddModal";
import AddNotificationModal from "../../../../components/models/Notifications/AddModal";
import { useTranslation } from "react-i18next";

function OffersNotif() {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState("Offers");
    const [isAddOfferModalOpen, setIsAddOfferModalOpen] = useState(false);
    const [isAddNotificationModalOpen, setIsAddNotificationModalOpen] = useState(false);

    const tabs = [
        { key: "Offers", label: t("offers.offersTab") },
        { key: "Notifications", label: t("offers.notifTab") },
    ];

    return (
        <div className="mt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                <div className='flex flex-col'>
                    <h1 className="page-title">{t("offers.title")}</h1>
                    <p className='text-[#8b9ab0] text-sm font-medium m-0'>{t("offers.subtitle")}</p>
                </div>
                <div className='flex items-end'>
                    <AddButton
                        onClick={() => {
                            if (activeTab === "Offers") {
                                setIsAddOfferModalOpen(true);
                            } else if (activeTab === "Notifications") {
                                setIsAddNotificationModalOpen(true);
                            }
                        }}
                    >
                        {activeTab === "Offers" ? t("offers.addOffer") : t("offers.addNotification")}
                    </AddButton>
                </div>
            </div>
            <div className="flex border-b border-gray-200 mb-3 ms-3">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => { setActiveTab(tab.key); }}
                        className={`px-4 py-2 text-[13px] ${activeTab === tab.key ? "text-active font-semibold border-b-2 border-active hover:cursor-pointer" : "text-gray-500 hover:cursor-pointer"}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            {activeTab === "Offers" && <Offers />}
            {activeTab === "Notifications" && <Notifications />}

            <AddOfferModal
                isOpen={isAddOfferModalOpen}
                onClose={() => setIsAddOfferModalOpen(false)}
            />
            <AddNotificationModal
                isOpen={isAddNotificationModalOpen}
                onClose={() => setIsAddNotificationModalOpen(false)}
            />
        </div>
    );
}

export default OffersNotif;