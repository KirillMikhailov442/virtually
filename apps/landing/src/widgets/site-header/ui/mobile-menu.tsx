"use client";

import { IconButton, Menu, Portal } from "@chakra-ui/react";
import { Menu as MenuIcon } from "lucide-react";

import { FEATURES_ANCHOR, PLATFORMS_ANCHOR, PRODUCT_PATH } from "@shared/config";
import type { LandingMessages } from "@shared/i18n";

import styles from "./site-header.module.scss";

interface MobileMenuProps {
  messages: LandingMessages;
}

export function MobileMenu({ messages }: MobileMenuProps) {
  return (
    <Menu.Root positioning={{ placement: "bottom-end" }}>
      <Menu.Trigger asChild>
        <IconButton aria-label={messages.navigation} className={styles.menuTrigger} variant="ghost">
          <MenuIcon aria-hidden="true" />
        </IconButton>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content className={styles.menuContent}>
            <Menu.Item asChild value="features">
              <a href={FEATURES_ANCHOR}>{messages.features}</a>
            </Menu.Item>
            <Menu.Item asChild value="download">
              <a href={PLATFORMS_ANCHOR}>{messages.download}</a>
            </Menu.Item>
            <Menu.Separator />
            <Menu.Item asChild value="sign-in">
              <a href={PRODUCT_PATH}>{messages.signIn}</a>
            </Menu.Item>
            <Menu.Item asChild value="start">
              <a href={PRODUCT_PATH}>{messages.start}</a>
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
