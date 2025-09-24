import React, { useState } from 'react';
import { Settings, AlertCircle, CheckCircle, Clock, Filter, Search, ArrowRight, MessageSquare, Send } from 'lucide-react';
import { Recommendation } from '../utils/mockData';

interface RecommendationsProps {
	recommendations: Recommendation[];
}

const Recommendations: React.FC<RecommendationsProps> = ({ recommendations }) => {
	const [searchTerm, setSearchTerm] = useState('');
	const [priorityFilter, setPriorityFilter] = useState('all');
	const [categoryFilter, setCategoryFilter] = useState('all');
	const [statusFilter, setStatusFilter] = useState('all');
	const [chatInput, setChatInput] = useState('Suggest top actions to reduce high-risk entities');
	const [chatLoading, setChatLoading] = useState(false);
	const [chatReply, setChatReply] = useState<string | null>(null);

	const getPriorityColor = (priority: string) => {
		switch (priority) {
			case 'High': return 'bg-red-100 text-red-800 border-red-200';
			case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
			case 'Low': return 'bg-green-100 text-green-800 border-green-200';
			default: return 'bg-gray-100 text-gray-800 border-gray-200';
		}
	};

	const getStatusIcon = (status: string) => {
		switch (status) {
			case 'Completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
			case 'In Progress': return <Clock className="h-4 w-4 text-yellow-500" />;
			default: return <AlertCircle className="h-4 w-4 text-red-500" />;
		}
	};

	const filteredRecommendations = recommendations
		.filter(rec => 
			rec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
			rec.description.toLowerCase().includes(searchTerm.toLowerCase())
		)
		.filter(rec => priorityFilter === 'all' || rec.priority === priorityFilter)
		.filter(rec => categoryFilter === 'all' || rec.category === categoryFilter)
		.filter(rec => statusFilter === 'all' || rec.status === statusFilter);

	const categories = [...new Set(recommendations.map(r => r.category))];

	async function sendChat() {
		const apiKey = import.meta.env.VITE_GROQ_API_KEY as string | undefined;
		if (!apiKey) {
			setChatReply('Missing VITE_GROQ_API_KEY in your .env file.');
			return;
		}
		try {
			setChatLoading(true);
			setChatReply(null);
			const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'Authorization': `Bearer ${apiKey}`
				},
				body: JSON.stringify({
					model: 'llama-3.1-70b-versatile',
					messages: [
						{ role: 'system', content: 'You are a cybersecurity co-pilot. Be concise. Use provided context to give actionable, prioritized recommendations. Risk scores range 5-50; higher means higher risk.' },
						{ role: 'user', content: `Context: categories=${categories.join(', ')} | total=${recommendations.length}\n\n${chatInput}` }
					],
					temperature: 0.2
				})
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data?.error?.message || 'Chat failed');
			setChatReply(data.choices?.[0]?.message?.content?.trim() || '');
		} catch (e: any) {
			setChatReply(e.message || 'Failed to get response');
		} finally {
			setChatLoading(false);
		}
	}

	return (
		<div className="space-y-6">
			{/* Search and Filters */}
			<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
					<div className="relative">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
						<input
							type="text"
							placeholder="Search recommendations..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
						/>
					</div>
					
					<select
						value={priorityFilter}
						onChange={(e) => setPriorityFilter(e.target.value)}
						className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
					>
						<option value="all">All Priorities</option>
						<option value="High">High Priority</option>
						<option value="Medium">Medium Priority</option>
						<option value="Low">Low Priority</option>
					</select>

					<select
						value={categoryFilter}
						onChange={(e) => setCategoryFilter(e.target.value)}
						className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
					>
						<option value="all">All Categories</option>
						{categories.map(category => (
							<option key={category} value={category}>{category}</option>
						))}
					</select>

					<select
						value={statusFilter}
						onChange={(e) => setStatusFilter(e.target.value)}
						className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
					>
						<option value="all">All Statuses</option>
						<option value="Pending">Pending</option>
						<option value="In Progress">In Progress</option>
						<option value="Completed">Completed</option>
					</select>
				</div>
			</div>

			{/* Summary Cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
				<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm font-medium text-gray-600">High Priority</p>
							<p className="text-2xl font-bold text-red-600">
								{recommendations.filter(r => r.priority === 'High').length}
							</p>
						</div>
						<div className="bg-red-100 p-3 rounded-lg">
							<AlertCircle className="h-6 w-6 text-red-600" />
						</div>
					</div>
				</div>

				<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm font-medium text-gray-600">In Progress</p>
							<p className="text-2xl font-bold text-yellow-600">
								{recommendations.filter(r => r.status === 'In Progress').length}
							</p>
						</div>
						<div className="bg-yellow-100 p-3 rounded-lg">
							<Clock className="h-6 w-6 text-yellow-600" />
						</div>
					</div>
				</div>

				<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm font-medium text-gray-600">Completed</p>
							<p className="text-2xl font-bold text-green-600">
								{recommendations.filter(r => r.status === 'Completed').length}
							</p>
						</div>
						<div className="bg-green-100 p-3 rounded-lg">
							<CheckCircle className="h-6 w-6 text-green-600" />
						</div>
					</div>
				</div>
			</div>

			{/* Recommendations List */}
			<div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
				<div className="px-6 py-4 border-b border-gray-200">
					<h2 className="text-lg font-semibold text-gray-900">
						Recommendations ({filteredRecommendations.length})
					</h2>
				</div>
				
				<div className="divide-y divide-gray-200">
					{filteredRecommendations.map((recommendation) => (
						<div key={recommendation.id} className="p-6 hover:bg-gray-50 transition-colors duration-150">
							<div className="flex items-start justify-between mb-3">
								<div className="flex items-start space-x-3">
									{getStatusIcon(recommendation.status)}
									<div className="flex-1">
										<h3 className="text-sm font-medium text-gray-900 mb-1">
											{recommendation.title}
										</h3>
										<p className="text-sm text-gray-600 mb-3">
											{recommendation.description}
										</p>
									</div>
								</div>
								<div className="flex items-center space-x-2">
									<span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(recommendation.priority)}`}>
										{recommendation.priority}
									</span>
								</div>
							</div>
							
							<div className="ml-7 space-y-3">
								{/* Implementation Steps */}
								{recommendation.steps && recommendation.steps.length > 0 && (
									<div>
										<h4 className="text-xs font-medium text-gray-700 mb-2">Implementation Steps:</h4>
										<div className="space-y-2">
											{recommendation.steps.map((step, index) => (
												<div key={index} className="flex items-start space-x-2 text-sm text-gray-600">
													<span className="flex-shrink-0 w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">
														{index + 1}
													</span>
													<span>{step}</span>
												</div>
											))}
										</div>
									</div>
								)}
								
								{/* Expected Impact */}
								{recommendation.expectedImpact && (
									<div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
										<div className="flex items-start space-x-2">
											<ArrowRight className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
											<div>
												<h4 className="text-xs font-medium text-blue-900 mb-1">Expected Impact:</h4>
												<p className="text-sm text-blue-800">{recommendation.expectedImpact}</p>
											</div>
										</div>
									</div>
								)}
								
								<div className="flex items-center justify-between text-xs text-gray-500">
									<div className="flex items-center space-x-4">
										<span>Category: {recommendation.category}</span>
										<span>Risk Reduction: {recommendation.riskReduction}%</span>
									</div>
									<span>Created: {new Date(recommendation.createdAt).toLocaleDateString()}</span>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			{filteredRecommendations.length === 0 && (
				<div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
					<Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
					<h3 className="text-lg font-medium text-gray-900 mb-2">No Recommendations Found</h3>
					<p className="text-sm text-gray-600">Try adjusting your search criteria or filters.</p>
				</div>
			)}

			{/* Chat Assistant */}
			<div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
				<div className="flex items-center mb-3">
					<MessageSquare className="h-5 w-5 text-blue-600 mr-2" />
					<h3 className="text-lg font-semibold text-gray-900">Security Co‑Pilot</h3>
				</div>
				<div className="flex items-center space-x-2">
					<input
						value={chatInput}
						onChange={(e) => setChatInput(e.target.value)}
						placeholder="Ask for recommendations..."
						className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
					/>
					<button
						onClick={sendChat}
						disabled={chatLoading}
						className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-60 flex items-center"
					>
						{chatLoading ? 'Thinking…' : <><Send className="h-4 w-4 mr-2" /> Send</>}
					</button>
				</div>
				{chatReply && (
					<div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-md text-sm text-blue-900 whitespace-pre-wrap">
						{chatReply}
					</div>
				)}
			</div>
		</div>
	);
};

export default Recommendations;