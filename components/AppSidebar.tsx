import { Calendar, ChevronDown, ChevronUp, Home, Inbox, Plus, Projector, Search, Settings, User2 } from "lucide-react"


import Link from "next/link"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"


import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import Image from "next/image"
import { Collapsible } from "./ui/collapsible"
import { CollapsibleTrigger } from "@radix-ui/react-collapsible"

// Menu items.
const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Inbox",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Calendar",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
]

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">

      <SidebarHeader className="py-4">
<SidebarMenu>
  <SidebarMenuItem>
    <SidebarMenuButton asChild>
<Link href={"/"}>
{/* <Image src={""} alt="logo" width={20} height={20}/> */}
<span>Lama Dev</span>
</Link>

    </SidebarMenuButton>
  </SidebarMenuItem>
</SidebarMenu>
      </SidebarHeader>

<SidebarSeparator />

      <SidebarContent>

        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>



      </SidebarContent>

      <SidebarFooter>
<SidebarMenu>
  <SidebarMenuItem>

<DropdownMenu>
  <DropdownMenuTrigger asChild>

    <SidebarMenuButton>
      <User2/> Hassan <ChevronUp className="ml-auto"/>
    </SidebarMenuButton>

  </DropdownMenuTrigger>

<DropdownMenuContent align="end">
  <DropdownMenuItem>
    Account
  </DropdownMenuItem>

  <DropdownMenuItem>
    Sitting
  </DropdownMenuItem>


    <DropdownMenuItem>
    Sign out
  </DropdownMenuItem>

</DropdownMenuContent>

</DropdownMenu>

  </SidebarMenuItem>
</SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}