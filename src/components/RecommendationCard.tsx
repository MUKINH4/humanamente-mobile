import { StyleSheet, Text, View } from "react-native";
import { Recommendation } from "../types/Recommendation";

type RecommendationCardProps = {
    recommendation: Recommendation;
};

const RecommendationCard = ({ recommendation }: RecommendationCardProps) => {
    const getImpactColor = (impact: string) => {
        switch (impact) {
            case 'HIGH': return '#F44336';
            case 'MEDIUM': return '#FFC107';
            case 'LOW': return '#4CAF50';
            default: return '#9b59b6';
        }
    };

    const getImpactText = (impact: string) => {
        switch (impact) {
            case 'HIGH': return 'Alto';
            case 'MEDIUM': return 'Médio';
            case 'LOW': return 'Baixo';
            default: return impact;
        }
    };

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.skillTitle}>🎓 {recommendation.upSkill}</Text>
                <View style={[styles.impactBadge, { backgroundColor: getImpactColor(recommendation.impactLevel) }]}>
                    <Text style={styles.impactText}>{getImpactText(recommendation.impactLevel)}</Text>
                </View>
            </View>
            
            <View style={styles.courseContainer}>
                <Text style={styles.courseLabel}>📚 Curso sugerido:</Text>
                <Text style={styles.courseText}>{recommendation.courseSuggestion}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#2a2a2a',
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        borderLeftWidth: 3,
        borderLeftColor: '#9b59b6',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        gap: 8,
    },
    skillTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#fff',
        flex: 1,
    },
    impactBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    impactText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '700',
    },
    courseContainer: {
        backgroundColor: '#1a1a1a',
        borderRadius: 6,
        padding: 10,
    },
    courseLabel: {
        fontSize: 11,
        color: '#9b59b6',
        fontWeight: '600',
        marginBottom: 4,
    },
    courseText: {
        fontSize: 13,
        color: '#ddd',
        lineHeight: 18,
    },
});

export default RecommendationCard;
