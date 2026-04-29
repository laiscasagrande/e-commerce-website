'use client'

import { Breadcrumbs, Button, Dropdown, Label, SearchField } from "@heroui/react"
import { Menu, Search, ShoppingCart, User } from "lucide-react"
import Link from "next/link"
import type { Selection } from "@heroui/react";
import { useState } from "react";

export default function Header() {
    const [selected, setSelected] = useState<Selection>(new Set(["apple"]));
    return (
        <header>
            <main className="bg-black h-8 text-gray-50 text-xs md:text-sm flex gap-2 justify-center items-center">
                <p>Sing up and get 20% off to your first order. </p><Link href="/" className="underline"> Sing Up Now</Link>
            </main>
            <main className="p-[1rem] lg:p-[1.5rem] flex items-center justify-between sm:justify-around">
                <section className="flex items-center gap-2">
                    <Dropdown>
                        <Button isIconOnly aria-label="Menu" className="bg-gray-100">
                            <Menu className="block sm:hidden text-black" aria-label="Menu" />
                        </Button>
                        <Dropdown.Popover className="min-w-[256px]">
                            <Dropdown.Menu
                                selectedKeys={selected}
                                selectionMode="multiple"
                                onSelectionChange={setSelected}
                            >
                                <Dropdown.Section>
                                    <Dropdown.Item id="shop" textValue="Shop p">
                                        <Dropdown.ItemIndicator />
                                        <Label>Shop p</Label>
                                    </Dropdown.Item>
                                    <Dropdown.Item id="sale" textValue="On Sale">
                                        <Dropdown.ItemIndicator />
                                        <Label>On Sale</Label>
                                    </Dropdown.Item>
                                    <Dropdown.Item id="arrivals" textValue="New Arrivals">
                                        <Dropdown.ItemIndicator />
                                        <Label>New Arrivals</Label>
                                    </Dropdown.Item>
                                </Dropdown.Section>
                                <Dropdown.Item id="brands" textValue="Brands">
                                    <Dropdown.ItemIndicator />
                                    <Label>Brands</Label>
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown.Popover>
                    </Dropdown>
                    <h1 className="font-extrabold text-2xl">SHOP.CO</h1>
                </section>
                <section className="hidden sm:block">
                    <Breadcrumbs>
                        <Breadcrumbs.Item href="#">Shop p</Breadcrumbs.Item>
                        <Breadcrumbs.Item href="#">On Sale</Breadcrumbs.Item>
                        <Breadcrumbs.Item href="#">New Arrivals</Breadcrumbs.Item>
                        <Breadcrumbs.Item href="#">Brands</Breadcrumbs.Item>
                    </Breadcrumbs>
                </section>
                <section className="hidden md:block">
                    <SearchField fullWidth name="search" className="w-[10rem] md:w-[15rem] lg:w-[25rem] xl:w-[30rem]">
                        <SearchField.Group className="border px-3 py-2 focus-within:ring-2 focus-within:ring-gray-400">
                            <SearchField.SearchIcon />
                            <SearchField.Input placeholder="Search..."/>
                            <SearchField.ClearButton />
                        </SearchField.Group>
                    </SearchField>
                </section>
                <section className="flex gap-5">
                    <Search className="block md:hidden" />
                    <ShoppingCart />
                    <User />
                </section>
            </main>
        </header>
    )
}