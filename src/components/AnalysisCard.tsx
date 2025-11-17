import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Analysis } from "../types/Analysis";
import { EvilIcons } from "@expo/vector-icons";
import { deleteAnalysis } from "../services/analysis";

type AnalysisCardProps = {
    analysis: Analysis;
    onPress?: () => void;
    onDelete?: () => void;
};

const AnalysisCard = ({ analysis, onPress, onDelete }: AnalysisCardProps) => {
    const getScoreColor = (score: number) => {
        if (score >= 8) return '#4CAF50';
        if (score >= 6) return '#FFC107';
        if (score >= 4) return '#FF9800';
        return '#F44336';
    };

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    const handleDelete = async () => {
            Alert.alert(
                "Confirmação",
                "Você tem certeza que deseja deletar esta análise?",
                [
                    {
                        text: "Cancelar",
                        style: "cancel"
                    },
                    {
                        text: "Deletar",
                        onPress: async () => {
                            try {
                                await deleteAnalysis(Number.parseInt(analysis.id));
                                // Chama o callback para atualizar a lista
                                if (onDelete) {
                                    onDelete();
                                }
                            } catch (error) {
                                console.error("Failed to delete analysis:", error);
                                Alert.alert("Erro", "Não foi possível deletar a análise");
                            }
                        },
                        style: "destructive"
                    }
                ]
            );
    };

    return (
        <TouchableOpacity 
            style={styles.card} 
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.header}>
                <Text style={styles.title} numberOfLines={1}>{analysis.jobTitle}</Text>
                <View style={[styles.scoreBadge, { backgroundColor: getScoreColor(analysis.overallScore) }]}>
                    <Text style={styles.scoreText}>{analysis.overallScore.toFixed(1)}</Text>
                </View>
            </View>
            
            <Text style={styles.description} numberOfLines={2}>{analysis.jobDescription}</Text>
            
            <View style={styles.recommendationContainer}>
                <Text style={styles.recommendationLabel}>💡 Recomendação IA:</Text>
                <Text style={styles.recommendation}>{analysis.aiRecommendation}</Text>
            </View>
            
            <View style={styles.footer}>
                <View>
                    <Text style={styles.date}>📅 {formatDate(analysis.analysisDate)}</Text>
                </View>
                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                    <Text style={{color: '#F44336'}}>Deletar</Text>
                    <EvilIcons name="trash" size={24} color="#F44336" />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        padding: 10,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#9b59b6',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
        margin: 'auto',
        width:'95%'
    },
    deleteButton: {
        flexDirection:'row', 
        alignItems:'center', 
        borderWidth: 1, 
        padding: 4, 
        paddingLeft: 8, 
        borderRadius: 8, 
        borderColor: '#F44336'
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#fff',
        flex: 1,
        marginRight: 12,
    },
    scoreBadge: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scoreText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    description: {
        fontSize: 14,
        color: '#ccc',
        marginBottom: 16,
        lineHeight: 20,
    },
    recommendationContainer: {
        backgroundColor: '#2a2a2a',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        borderLeftWidth: 3,
        borderLeftColor: '#9b59b6',
    },
    recommendationLabel: {
        fontSize: 12,
        color: '#9b59b6',
        fontWeight: '600',
        marginBottom: 6,
    },
    recommendation: {
        fontSize: 13,
        color: '#ddd',
        lineHeight: 18,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    date: {
        fontSize: 12,
        color: '#999',
    },
});

export default AnalysisCard;