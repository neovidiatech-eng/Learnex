import { useState } from "react";
import Offers from "./components/Offers";
import { mockData } from "./components/Offers";
import AddButton from "../../../../components/ui/AddButton";
import Notifications from "./components/Notifications";
import AddOfferModal from "../../../../components/models/Offers/AddModal"
import AddNotificationModal from "../../../../components/models/Notifications/AddModal"


const Tabs = ["Offers", "Notifications"]

function OffersNotif() {
    const [activeTab, setActiveTab] = useState("Offers")
    const [isAddOfferModalOpen, setIsAddOfferModalOpen] = useState(false);
    const [isAddNotificationModalOpen, setIsAddNotificationModalOpen] = useState(false);

    return (
        <div className="mt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                <div className='flex flex-col'>
                    <h1 className='text-[#163f5f] text-2xl font-bold m-0'>Offers & Notifications</h1>
                    <p className='text-[#8b9ab0] text-sm font-medium m-0'>{mockData.length} Offers & Notifications found</p>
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
                        {activeTab === "Offers" ? "Add Offer" : "Add Notification"}
                    </AddButton>
                </div>
            </div>
            <div className="flex border-b border-gray-200 mb-3 ml-3">
                {Tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => { setActiveTab(tab) }}
                        className={`px-4 py-2 text-[13px] ${activeTab === tab ? "text-[#163f5f] font-semibold border-b-2 border-[#163f5f] hover:cursor-pointer" : "text-gray-500 hover:cursor-pointer"}`}
                    >{tab}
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
    )
} export default OffersNotif