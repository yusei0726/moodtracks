/**
 * Time Category Selector Component
 * Tab selector for morning/day/night categories
 */

import React from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';
import type {TimeCategory} from '../types/database';

interface Props {
  selected: TimeCategory;
  onSelect: (category: TimeCategory) => void;
}

interface TabItem {
  key: TimeCategory;
  label: string;
}

const TABS: TabItem[] = [
  {key: 'morning', label: '朝'},
  {key: 'day', label: '昼'},
  {key: 'night', label: '夜'},
];

export const TimeCategorySelector: React.FC<Props> = ({selected, onSelect}) => {
  const handlePress = (category: TimeCategory) => {
    if (category !== selected) {
      onSelect(category);
    }
  };

  return (
    <View style={styles.container}>
      {TABS.map(tab => {
        const isSelected = tab.key === selected;
        return (
          <Pressable
            key={tab.key}
            style={[styles.tab, isSelected && styles.tabSelected]}
            onPress={() => handlePress(tab.key)}>
            <Text style={[styles.tabText, isSelected && styles.tabTextSelected]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1D',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginHorizontal: 4,
    backgroundColor: '#2D2D35',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabSelected: {
    backgroundColor: '#6B4EFF',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8E8E93',
  },
  tabTextSelected: {
    color: '#FFFFFF',
  },
});
