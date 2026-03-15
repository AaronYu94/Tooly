import React from 'react'
import { View, Text, StyleSheet, Dimensions } from 'react-native'
import { LineChart, BarChart } from 'react-native-chart-kit'
import { ChartComponent } from '../../../types/schema'
import { DataEntry } from '../../data/storage'

const screenWidth = Dimensions.get('window').width

interface Props {
  component: ChartComponent
  entries: DataEntry[]
}

export default function ToolChart({ component, entries }: Props) {
  const recent = entries.slice(-10)

  if (recent.length < 2) {
    return (
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>至少需要 2 条记录才能显示图表</Text>
      </View>
    )
  }

  const labels = recent.map(e =>
    new Date(e.createdAt).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })
  )
  const values = recent.map(e => Number(e.fields[component.yField] ?? 0))

  const chartData = {
    labels,
    datasets: [{ data: values }],
  }

  const chartConfig = {
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
    labelColor: () => '#999',
    strokeWidth: 2,
    propsForDots: { r: '4', strokeWidth: '2', stroke: '#2563EB' },
  }

  const width = screenWidth - 48

  return (
    <View style={styles.container}>
      {component.label && <Text style={styles.title}>{component.label}</Text>}
      {component.chartType === 'line' ? (
        <LineChart
          data={chartData}
          width={width}
          height={180}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      ) : (
        <BarChart
          data={chartData}
          width={width}
          height={180}
          chartConfig={chartConfig}
          style={styles.chart}
          yAxisLabel=""
          yAxisSuffix=""
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  title: { fontSize: 14, color: '#555', marginBottom: 8, fontWeight: '500' },
  chart: { borderRadius: 10 },
  placeholder: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 10,
  },
  placeholderText: { color: '#BBB', fontSize: 13 },
})
