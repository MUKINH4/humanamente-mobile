import { FlatList, StyleSheet, Text, View } from "react-native";
import { Task } from "../types/Task";
import RecommendationCard from "./RecommendationCard";

type TaskCardProps = {
    task: Task;
};

const TaskCard = ({ task }: TaskCardProps) => {

    const getClassificationColor = (classification: string) => {
        const upperClass = classification.toUpperCase();
        if (upperClass.includes('AUTOMATED') || upperClass.includes('AUTOMATIZÁVEL')) return '#F44336';
        if (upperClass.includes('HYBRID') || upperClass.includes('HÍBRIDO')) return '#FF9800';
        if (upperClass.includes('HUMAN') || upperClass.includes('HUMANO')) return '#4CAF50';
        return '#4CAF50';
    };

    const getHumanClassification = (classification: string) => {
        switch (classification.toUpperCase()) {
            case 'HUMAN': return 'HUMANO';
            case 'HYBRID': return 'HÍBRIDO';
            case 'AUTOMATED': return 'AUTOMATIZÁVEL';
            default: return classification;
        }
    }

    const getScoreColor = (score: number) => {
        if (score >= 8) return '#4CAF50';
        if (score >= 6) return '#FFC107';
        if (score >= 4) return '#FF9800';
        return '#F44336';
    };

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <View style={[styles.classificationBadge, { backgroundColor: getClassificationColor(task.classification) }]}>
                        <Text style={styles.classificationText}>{getHumanClassification(task.classification)}</Text>
                    </View>
                    <View style={[styles.scoreBadge, { borderColor: getScoreColor(task.humanCoreScore) }]}>
                        <Text style={[styles.scoreText, { color: getScoreColor(task.humanCoreScore) }]}>
                            {task.humanCoreScore.toFixed(1)}
                        </Text>
                        <Text style={styles.scoreLabel}>Score</Text>
                    </View>
                </View>
            </View>

            <Text style={styles.description}>{task.description}</Text>

            <View style={styles.reasonContainer}>
                <Text style={styles.reasonLabel}>🎯 Razão:</Text>
                <Text style={styles.reasonText}>{task.reason}</Text>
            </View>

            {task.recommendations && task.recommendations.length > 0 && (
                <View style={styles.recommendationsSection}>
                    <Text style={styles.sectionTitle}>💡 Recomendações ({task.recommendations.length})</Text>
                    <FlatList 
                        data={task.recommendations}
                        renderItem={({ item }) => <RecommendationCard recommendation={item} />}
                    />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#9b59b6',
    },
    header: {
        marginBottom: 16,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flexWrap: 'wrap',
    },
    classificationBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    classificationText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    scoreBadge: {
        borderWidth: 2,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 4,
        alignItems: 'center',
    },
    scoreText: {
        fontSize: 18,
        fontWeight: '700',
    },
    scoreLabel: {
        fontSize: 10,
        color: '#999',
        marginTop: -2,
    },
    description: {
        fontSize: 15,
        color: '#fff',
        lineHeight: 22,
        marginBottom: 16,
        fontWeight: '500',
    },
    reasonContainer: {
        backgroundColor: '#2a2a2a',
        borderRadius: 8,
        padding: 12,
        marginBottom: 16,
        borderLeftWidth: 3,
        borderLeftColor: '#9b59b6',
    },
    reasonLabel: {
        fontSize: 13,
        color: '#9b59b6',
        fontWeight: '600',
        marginBottom: 6,
    },
    reasonText: {
        fontSize: 14,
        color: '#ddd',
        lineHeight: 20,
    },
    recommendationsSection: {
        marginTop: 8,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 12,
    },
});

export default TaskCard;

