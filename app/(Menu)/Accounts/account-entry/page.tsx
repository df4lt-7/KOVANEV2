import React from 'react'
import {LiquidSurface} from  "@/components/usages/GlassPanel";
// Import or define AccountConnectionModal here if it exists. For now we use a placeholder.
const AccountConnectionModal = () => <div>Modal</div>;

const modal = () => {
    return (
        <LiquidSurface className={"min-h-screen min-w-screen flex items-center justify-center p-4 bg-gray-950 text-gray-50"}>
            <AccountConnectionModal/>
        </LiquidSurface>
    )
}
export default modal
